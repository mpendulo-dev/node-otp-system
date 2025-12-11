const otpService = require("../utils/otp");

exports.generate = async (req, res) => {
  const { email } = req.body;

  try {
    await otpService.generateOtp(email);
    res.status(200).send("OTP sent successfully");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating OTP");
  }
};

exports.verify = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const isValid = await otpService.verifyOtp(email, otp);

    if (isValid) {
      res.status(200).send("OTP verified successfully");
    } else {
      res.status(400).send("Invalid OTP");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Error verifying OTP");
  }
};
