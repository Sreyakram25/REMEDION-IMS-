const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

// Ensure JWT_SECRET is set in .env
if (!process.env.JWT_SECRET) {
    throw new Error("FATAL ERROR: JWT_SECRET is not defined in .env file.");
}

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if all fields are provided
        if (!username || !email || !password || !role) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if email is already in use (for any role)
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Hash password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({ username, email, password: hashedPassword, role });

        res.status(201).json({ message: "User registered successfully", user });
    } catch (err) {
        console.error("Error registering user:", err.message, err.stack);
        res.status(500).json({ message: "Error registering user" });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        // Find user by email
        const user = await User.findOne({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({ message: "Login successful", token });
    } catch (err) {
        console.error("Login error:", err.message, err.stack);
        res.status(500).json({ message: "Login error" });
    }
};

// Logout by clearing client-side token
exports.logout = (req, res) => {
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successful" });
};

// Example protected dashboard route
exports.dashboard = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized access" });
        }

        res.status(200).json({ message: `Welcome ${req.user.username}` });
    } catch (err) {
        console.error("Dashboard error:", err.message, err.stack);
        res.status(500).json({ message: "Error loading dashboard" });
    }
};
