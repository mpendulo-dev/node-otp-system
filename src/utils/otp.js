const otpGenerator = require("otp-generator");
const OTP = require("./otp.model");
const transporter = require("../config/email");

module.exports = {
  generateOtp: async (email) => {
    const otp = otpGenerator.generate(6, {
      digits: true,
      alphabets: false,
      upperCase: false,
      specialChars: false,
    });

    await OTP.create({ email, otp });

    await transporter.sendMail({
      from: processe.env.EMAIL_USER,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is: ${otp}`,
    });

    return otp;
  },

  verifyOtp: async (email, otp) => {
    const record = await OTP.findOne({ email, otp }).exec();
    return !!record;
  },
};
