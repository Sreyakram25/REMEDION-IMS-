const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendRegistrationEmail = async (email, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Registration Successful',
    text: `Hello ${name},\n\nYou have successfully registered! Welcome to the platform.`,
  };

  return transporter.sendMail(mailOptions); // ✅ Fixed return statement
};

module.exports = { sendRegistrationEmail, transporter };
