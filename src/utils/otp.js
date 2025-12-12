const otpGenerator = require("otp-generator");
const OTP = require("../models/otp_model");
const transporter = require("../config/email");
const bcrypt = require("bcrypt");
const saltRounds = 10;

exports.generateOtp = async (email) => {
  const otp = otpGenerator.generate(6, {
    lowerCaseAlphabets: false,
    upperCaseAlphabets: false,
    specialChars: false,
  });

  const hashedOtp = await bcrypt.hash(otp, saltRounds);
  await OTP.create({ email, otp: hashedOtp });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "OTP Verification",
    text: `Your OTP is: ${otp}`,
  });

  return otp;
};

exports.verifyOtp = async (email, otp) => {
  const record = await OTP.findOne({ email }).exec();
  if (!record) return false;

  // Compare provided OTP with hashed OTP
  const isMatch = await bcrypt.compare(otp, record.otp);
  return isMatch;
};
