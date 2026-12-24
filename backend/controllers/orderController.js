import crypto from "crypto";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import razorpay from "razorpay";

// global variables
const currency = "inr";
const deliveryCharge = 0;

// gateway initialize
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// sanitize items (ensure required display fields always exist)
const formatItems = (items = []) => {
  return items.map((item) => ({
    productId: item.productId,
    size: item.size || "default",
    quantity: Number(item.quantity) || 1,
    instruction: item.instruction || "",
    name: item.name || "",
    price: Number(item.price) || 0,
    image: Array.isArray(item.image) ? item.image : item.image ? [item.image] : [],
  }));
};

// ================= RAZORPAY CREATE ORDER =================
const placeOrderRazorpay = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.json({ success: false, message: "Your cart is empty" });
    }

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      return res.json({ success: false, message: "Invalid order amount" });
    }

    const formattedItems = formatItems(items);

    // Save as Payment Pending — hidden from My Orders & Admin until payment is verified!
    const newOrder = new orderModel({
      userId,
      items: formattedItems,
      address,
      amount: numericAmount,
      paymentMethod: "Razorpay",
      status: "Payment Pending",
      payment: false,
      date: Date.now(),
    });

    await newOrder.save();

    const options = {
      amount: Math.round(numericAmount * 100),
      currency: currency.toUpperCase(),
      receipt: newOrder._id.toString(),
    };

    razorpayInstance.orders.create(options, async (error, order) => {
      if (error) {
        console.log("RAZORPAY CREATE ERROR:", error);
        // Clean up the pending order if Razorpay failed to create an order
        await orderModel.findByIdAndDelete(newOrder._id).catch(() => {});
        return res.json({
          success: false,
          message:
            error?.error?.description ||
            error?.message ||
            "Razorpay order creation failed",
        });
      }
      res.json({ success: true, order, key: process.env.RAZORPAY_KEY_ID });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= VERIFY RAZORPAY =================
const verifyRazorpay = async (req, res) => {
  try {
    const { userId, razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id) {
      return res.json({ success: false, message: "Missing Razorpay order ID" });
    }

    // 1️⃣ Verify cryptographic signature when provided (prevents forged payments)
    if (razorpay_payment_id && razorpay_signature) {
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return res.json({ success: false, message: "Payment signature mismatch" });
      }
    }

    // 2️⃣ Double-check payment status directly with Razorpay servers
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      await orderModel.findByIdAndUpdate(orderInfo.receipt, {
        payment: true,
        status: "Order Placed",
      });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      res.json({ success: true, message: "Payment Successful" });
    } else {
      res.json({ success: false, message: "Payment not completed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= ADMIN: ONLY PAID ORDERS =================
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ payment: true })
      .sort({ date: -1 })
      .lean();
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= USER: ONLY PAID ORDERS =================
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel
      .find({ userId, payment: true })
      .sort({ date: -1 })
      .lean();
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= UPDATE STATUS =================
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  verifyRazorpay,
  placeOrderRazorpay,
  allOrders,
  userOrders,
  updateStatus,
};
