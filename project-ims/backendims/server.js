require("dotenv").config(); // Load environment variables first
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const { Sequelize, DataTypes } = require("sequelize");

// ✅ Initialize Express FIRST
const app = express();
const port = process.env.PORT || 5172;

// ✅ Middleware (AFTER initializing app)
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/uploads", express.static("uploads")); // Serve uploaded files

// ✅ Initialize Sequelize
const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: process.env.DB_NAME || "database.sqlite",
    logging: false, // Disable logging for cleaner output
});

// Define Models
const User = sequelize.define("User", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    role: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
});

// Hash password before saving
User.beforeSave(async (user) => {
    if (user.changed("password")) {
        user.password = await bcrypt.hash(user.password, 10);
    }
});

// Define Incident Model
const Incident = sequelize.define("Incident", {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    impact: { type: DataTypes.STRING, allowNull: false },
    urgency: { type: DataTypes.STRING, allowNull: false },
    image: { type: DataTypes.STRING }, // Store image path (optional)
});

// Connect to Database
(async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected successfully");
        await sequelize.sync({ alter: true });
        console.log("✅ Database synced");
    } catch (error) {
        console.error("❌ Database connection error:", error);
    }
})();

// Email Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
  },
  debug: true, // Add this
});

// ✅ Configure Multer for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
    }
});

const upload = multer({ storage });

// ✅ Register Route
app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, role, password } = req.body;

        if (!name || !email || !role || !password) {
            return res.status(400).json({ error: "All fields are required." });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists." });
        }

        const newUser = await User.create({ name, email, role, password });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "🎉 Registration Successful - Incident Management System",
            text: `Hello ${name},\n\nWelcome to the Incident Management System! Your account has been created successfully.\n\nThank you!`,
        });

        return res.status(201).json({ message: "✅ Registration successful!", user: newUser });
    } catch (error) {
        console.error("❌ Registration error:", error);
        return res.status(500).json({ error: "Server error occurred." });
    }
});

// ✅ Check if User Exists Before Login
app.post("/api/auth/check-user", async (req, res) => {
  try {
      const { email } = req.body;
      const user = await User.findOne({ where: { email } });

      return res.json({ exists: !!user });
  } catch (error) {
      console.error("❌ Error checking user existence:", error);
      return res.status(500).json({ error: "Server error occurred." });
  }
});

// ✅ Login Route
app.post("/api/auth/login", async (req, res) => {
  try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });

      if (!user) {
          return res.status(404).json({ error: "User not found. Please register first." });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
          return res.status(401).json({ error: "Invalid password." });
      }

      res.status(200).json({ message: "✅ Login successful!" });
  } catch (error) {
      console.error("❌ Error during login:", error);
      res.status(500).json({ error: "Server error occurred." });
  }
});

// ✅ Report Incident (with optional image upload)
app.post("/incidents", upload.single("image"), async (req, res) => {
    try {
        console.log("Received data:", req.body); // Debugging log
        console.log("Uploaded file:", req.file); // Check if a file is uploaded

        const { title, description, impact, urgency } = req.body;
        
        // Ensure required fields are present
        if (!title || !description || !impact || !urgency) {
            return res.status(400).json({ error: "All fields except image are required." });
        }

        // If no image is uploaded, set imagePath to null
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        // Create incident in the database
        const newIncident = await Incident.create({ title, description, impact, urgency, image: imagePath });

        console.log("Incident created:", newIncident); // Debugging log

        // Send notification email (optional)
        const mailOptions = {
            from: `"Incident Management System" <${process.env.EMAIL_USER}>`,
            to: "imsmini25@gmail.com",
            subject: `🛑 New Incident Reported: ${title}`,
            html: `
              <h2 style="color: #d32f2f;">🚨 New Incident Alert 🚨</h2>
              <p><strong>📌 Title:</strong> ${title}</p>
              <p><strong>📝 Description:</strong> ${description}</p>
              <p><strong>⚠️ Impact:</strong> ${impact}</p>
              <p><strong>🔥 Urgency:</strong> ${urgency}</p>
              ${imagePath ? `<p>📸 Screenshot: <a href="http://localhost:5172${imagePath}">View Image</a></p>` : ""}
              <p>🔗 <a href="http://localhost:5173/admin-dashboard">Click here to review the incident</a></p>
            `,
        };

        transporter.sendMail(mailOptions, (err) => {
            if (err) console.error("❌ Incident Email Error:", err);
        });

        res.status(201).json({ message: "Incident reported successfully.", incident: newIncident });

    } catch (error) {
        console.error("❌ Error creating incident:", error);
        res.status(500).json({ error: error.message || "Server error" });
    }
});

// ✅ Get All Incidents
app.get("/api/incidents", async (req, res) => {
    try {
        const incidents = await Incident.findAll({ order: [["createdAt", "DESC"]] });
        res.status(200).json(incidents);
    } catch (error) {
        res.status(500).json({ error: "❌ Server error." });
    }
});

// Default Route
app.get("/", (req, res) => {
    res.send("👋 Welcome to the Incident Management System API!");
});

// Start Server
if (process.env.NODE_ENV !== "test") {
    app.listen(port, () => {
        console.log(`🚀 Server running at http://localhost:${port}`);
    });
}

module.exports = app;
