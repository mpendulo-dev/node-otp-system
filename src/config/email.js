const nodemailer = require("nodemailer");

module.exports = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-mail@gmail.com",
    pass: "your-app-password",
  },
});
