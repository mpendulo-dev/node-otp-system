const otpService = require("../utils/otp");

exports.generate = async (req, res) => {
  const { email } = req.body;

  try {
    await otpService.generateOtp(email);
    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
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
      return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Error verifying OTP");
  }
};
