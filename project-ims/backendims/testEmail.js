require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const mailOptions = {
    from: process.env.EMAIL_USER,
    to: "sreyakram25@gmail.com",
    subject: "Test Email",
    text: "Hello, this is a test email!",
};

transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
        console.error("❌ Email sending error:", err);
    } else {
        console.log("✅ Email sent:", info.response);
    }
});
