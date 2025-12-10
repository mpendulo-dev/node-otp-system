const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

require(""); // Connect DB

const otpRoutes = require("");

const app = express();

app.use(bodyParser.json());
app.use(cors());

// Routes
app.use("/otp", otpRoutes);

module.exports = app;
