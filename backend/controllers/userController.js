import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
};

const normalizeEmail = (email = "") => String(email).trim().toLowerCase();
const normalizeAnswer = (ans = "") => String(ans).trim().toLowerCase();

// Route for user login
const loginUser = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const password = req.body.password || "";

        if (!email || !password) {
            return res.json({ success: false, message: "Please enter email and password" });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = createToken(user._id);
            res.json({
                success: true,
                token,
                user: {
                    name: user.name,
                    email: user.email,
                    _id: user._id
                }
            });
        } else {
            res.json({ success: false, message: "Invalid credentials" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Route for user register
const registerUser = async (req, res) => {
    try {
        const name = String(req.body.name || "").trim();
        const email = normalizeEmail(req.body.email);
        const password = req.body.password || "";
        const securityQuestion = String(req.body.securityQuestion || "").trim();
        const securityAnswerRaw = normalizeAnswer(req.body.securityAnswer);

        if (!name) {
            return res.json({ success: false, message: "Please enter your name" });
        }

        // checking user already exists or not
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        // validating email format & strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters" });
        }
        if (!securityQuestion || !securityAnswerRaw) {
            return res.json({ success: false, message: "Please select a security question and provide an answer" });
        }

        // hashing user password & security answer
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const hashedAnswer = await bcrypt.hash(securityAnswerRaw, salt);

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword,
            securityQuestion,
            securityAnswer: hashedAnswer
        });

        const user = await newUser.save();
        const token = createToken(user._id);

        res.json({
            success: true,
            token,
            user: {
                name: user.name,
                email: user.email,
                _id: user._id
            }
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Step 1 of Forgot Password: fetch user's security question
const getSecurityQuestion = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        if (!email || !validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email address" });
        }

        const user = await userModel.findOne({ email }).select("securityQuestion securityAnswer").lean();
        if (!user) {
            return res.json({ success: false, message: "No account found with this email" });
        }
        if (!user.securityQuestion || !user.securityAnswer) {
            return res.json({
                success: false,
                message: "No security question set on this account. Please contact WhatsApp support (+91 95408 92828)."
            });
        }

        res.json({ success: true, question: user.securityQuestion });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Step 2 of Forgot Password: verify security answer & reset password
const resetPassword = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const securityAnswerRaw = normalizeAnswer(req.body.securityAnswer);
        const newPassword = req.body.newPassword || "";

        if (!email || !securityAnswerRaw) {
            return res.json({ success: false, message: "Please enter your email and security answer" });
        }
        if (newPassword.length < 8) {
            return res.json({ success: false, message: "New password must be at least 8 characters" });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "No account found with this email" });
        }
        if (!user.securityAnswer) {
            return res.json({
                success: false,
                message: "No security question set on this account. Please contact support."
            });
        }

        const isAnswerValid = await bcrypt.compare(securityAnswerRaw, user.securityAnswer);
        if (!isAnswerValid) {
            return res.json({ success: false, message: "Incorrect security answer" });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.json({ success: true, message: "Password reset successful! Please login with your new password." });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Route for user profile
const getUserProfile = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await userModel.findById(userId).select("-password -securityAnswer").lean();
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        res.json({ success: true, user });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Route for admin login
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({ success: true, token });
        } else {
            res.json({ success: false, message: "Invalid credentials" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export {
    loginUser,
    registerUser,
    adminLogin,
    getUserProfile,
    getSecurityQuestion,
    resetPassword
};
