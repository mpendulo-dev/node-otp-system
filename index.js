const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

require("./src/config/db");

// const otpRoutes = require("");

app.use(cors());

app.use(express.json());

// Routes

app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});
// app.use("/otp", otpRoutes);

module.exports = app;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
