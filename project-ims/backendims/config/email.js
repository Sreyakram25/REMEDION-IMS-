const nodemailer = require("nodemailer");
require("dotenv").config();

// ✅ Setup Transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
    },
});

// ✅ Function to Send Registration Success Email
const sendSuccessEmail = async (toEmail, userName) => {
    const mailOptions = {
        from: process.env.EMAIL,
        to: toEmail,
        subject: "Registration Successful",
        text: `Hello ${userName},\n\nYour registration was successful! 🎉`,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("✅ Email Sent:", info.response);
    } catch (error) {
        console.error("❌ Error Sending Email:", error);
    }
};

module.exports = sendSuccessEmail;
