import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

// Lightweight in-memory cache for product listings (5 min TTL for Render free tier scale)
const productCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

const clearProductCache = () => {
  productCache.clear();
};

const CLOUDINARY_UPLOAD_OPTIONS = {
  resource_type: "image",
  transformation: [
    { width: 1200, height: 1600, crop: "limit" },
    { quality: "auto:good", fetch_format: "auto" }
  ]
};

// ADD PRODUCT
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      colour,
      bestseller
    } = req.body;

    // ✅ NORMALIZE FILES
    let files = [];

    if (Array.isArray(req.files)) {
      files = req.files;
    } else if (req.files) {
      files = Object.values(req.files).flat();
    }

    if (!files || files.length === 0 || !files[0].buffer) {
      return res.status(400).json({
        success: false,
        message: "At least one valid image is required"
      });
    }

    // ✅ CLOUDINARY UPLOAD (auto-compressed & capped at 1200x1600 to save storage & bandwidth)
    const uploadPromises = files.map((file) =>
      cloudinary.uploader.upload(
        `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
        CLOUDINARY_UPLOAD_OPTIONS
      )
    );

    const results = await Promise.all(uploadPromises);
    const imageUrls = results.map((r) => r.secure_url);

    // ✅ SAFE SIZE & COLOUR PARSE
    let parsedSizes = [];
    if (sizes) {
      try {
        parsedSizes = JSON.parse(sizes);
      } catch {
        parsedSizes = [];
      }
    }

    let parsedColours = [];
    if (req.body.colours) {
      try {
        parsedColours = JSON.parse(req.body.colours);
      } catch {
        parsedColours = [];
      }
    }
    if (colour && (!parsedColours || parsedColours.length === 0)) {
      parsedColours = [colour];
    }

    // ✅ CATEGORY NORMALIZATION (MAIN FIX)
   const safeCategory = category
  ?.toLowerCase()
  .trim()
  .replace(/\b\w/g, (c) => c.toUpperCase());

    const productData = {
      name,
      description,
      category: safeCategory,
      price: Number(price),
      subCategory: subCategory || "",
      sizes: parsedSizes,
      colour: colour || (parsedColours[0] || ""),
      colours: parsedColours,
      bestseller: bestseller === "true" || bestseller === true,
      image: imageUrls,
      date: Date.now()
    };

    const product = new productModel(productData);
    await product.save();
    clearProductCache();

    res.status(201).json({
      success: true,
      message: "Product Added"
    });

  } catch (error) {
    console.error("ADD PRODUCT ERROR 👉", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE / EDIT PRODUCT
const updateProduct = async (req, res) => {
  try {
    const {
      id,
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      colour,
      colours,
      bestseller
    } = req.body;

    const existingProduct = await productModel.findById(id);
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    let imageUrls = existingProduct.image;

    let files = [];
    if (Array.isArray(req.files)) {
      files = req.files;
    } else if (req.files) {
      files = Object.values(req.files).flat();
    }

    if (files && files.length > 0 && files[0]?.buffer) {
      const uploadPromises = files.map((file) =>
        cloudinary.uploader.upload(
          `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
          CLOUDINARY_UPLOAD_OPTIONS
        )
      );
      const results = await Promise.all(uploadPromises);
      imageUrls = results.map((r) => r.secure_url);
    }

    let parsedSizes = existingProduct.sizes;
    if (sizes !== undefined) {
      try {
        parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;
      } catch {
        parsedSizes = [];
      }
    }

    let parsedColours = existingProduct.colours || [];
    if (colours !== undefined) {
      try {
        parsedColours = typeof colours === "string" ? JSON.parse(colours) : colours;
      } catch {
        parsedColours = [];
      }
    } else if (colour && !parsedColours.length) {
      parsedColours = [colour];
    }

    const safeCategory = category
      ? category.toLowerCase().trim().replace(/\b\w/g, (c) => c.toUpperCase())
      : existingProduct.category;

    const updateData = {
      name: name !== undefined ? name : existingProduct.name,
      description: description !== undefined ? description : existingProduct.description,
      category: safeCategory,
      price: price !== undefined ? Number(price) : existingProduct.price,
      subCategory: subCategory !== undefined ? subCategory : existingProduct.subCategory,
      sizes: parsedSizes,
      colour: colour !== undefined ? colour : existingProduct.colour,
      colours: parsedColours,
      bestseller: bestseller !== undefined ? (bestseller === "true" || bestseller === true) : existingProduct.bestseller,
      image: imageUrls
    };

    await productModel.findByIdAndUpdate(id, updateData);
    clearProductCache();

    res.json({ success: true, message: "Product Updated Successfully" });
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR 👉", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// LIST PRODUCTS (cached + lean for speed & low RAM)
const listProducts = async (req, res) => {
  try {
    const { category, subCategory } = req.query;
    let filter = {};

    if (category) filter.category = category.toLowerCase().trim();
    if (subCategory) filter.subCategory = subCategory;

    const cacheKey = JSON.stringify(filter);
    const cached = productCache.get(cacheKey);
    const now = Date.now();

    res.set("Cache-Control", "public, max-age=120, s-maxage=300, stale-while-revalidate=600");

    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
      return res.json({ success: true, products: cached.products });
    }

    const products = await productModel.find(filter).sort({ date: -1 }).lean();
    productCache.set(cacheKey, { products, timestamp: now });

    res.json({ success: true, products });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// REMOVE PRODUCT
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    clearProductCache();
    res.json({ success: true, message: "Product Removed" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// SINGLE PRODUCT
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId).lean();
    res.json({ success: true, product });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { listProducts, addProduct, updateProduct, removeProduct, singleProduct };

