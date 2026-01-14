const express = require("express");
const bcrypt = require("bcryptjs");
const axios = require("axios"); // Import axios to send the reCAPTCHA verification request
const User = require("../models/userModel");
const sendSuccessEmail = require("../config/email"); // Make sure this is your correct email service file

const router = express.Router();

// Your Google reCAPTCHA secret key (replace with your actual secret key or use environment variable)
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET; // You can store this key securely in your environment variables

// ✅ Register API
router.post("/register", async (req, res) => {
    try {
        const { username, email, password, role, recaptcha } = req.body;

        // 🔴 Validate required fields
        if (!username || !email || !password || !role || !recaptcha) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // 🔴 Check if user already exists
        let user = await User.findOne({ email: email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Step 1: Verify reCAPTCHA with Google's API
        const recaptchaResponse = await axios.post(
            "https://www.google.com/recaptcha/api/siteverify",
            null,
            {
                params: {
                    secret: RECAPTCHA_SECRET, // Your secret key
                    response: recaptcha, // The reCAPTCHA token sent from the frontend
                },
            }
        );

        // Step 2: If reCAPTCHA verification fails
        if (!recaptchaResponse.data.success) {
            return res.status(400).json({ message: "reCAPTCHA verification failed. Please try again." });
        }

        // 🔒 Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 🛠️ Save User to Database
        user = new User({ username, email, password: hashedPassword, role });
        await user.save();

        // ✅ Send Registration Email (Don't fail registration if email sending fails)
        try {
            await sendSuccessEmail(email, username); // Email sending function
        } catch (emailError) {
            console.error("Email sending failed:", emailError);
        }

        res.status(201).json({ message: "Registration successful! Check your email." });

    } catch (err) {
        console.error("Server Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;
