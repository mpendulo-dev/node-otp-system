const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

require("./src/config/db");

const otpRoutes = require("./src/routes/otp_routes");

app.use(cors());

app.use(express.json());

// Routes
app.use("/otp", otpRoutes);

module.exports = app;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
