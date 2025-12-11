const otpGenerator = require("otp-generator");
const OTP = require("../models/otp_model");
const transporter = require("../config/email");

exports.generateOtp = async (email) => {
  const otp = otpGenerator.generate(6, {
    lowerCaseAlphabets: false,
    upperCaseAlphabets: false,
    specialChars: false,
  });

  await OTP.create({ email, otp });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "OTP Verification",
    text: `Your OTP is: ${otp}`,
  });

  return otp;
};

exports.verifyOtp = async (email, otp) => {
  const record = await OTP.findOne({ email, otp }).exec();
  return !!record;
};
