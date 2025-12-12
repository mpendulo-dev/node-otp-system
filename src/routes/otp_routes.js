const router = require("express").Router();
const otpController = require("../controllers/otp_controller");

router.post("/generate", otpController.generate);
router.post("/verify", otpController.verify);

module.exports = router;
