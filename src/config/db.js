const mongoose = require("mongoose");
const DatabaseURL = process.env.MONGODB_URL;

mongoose.connect(DatabaseURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on("error", (err) => console.error("MongoDB connection error:", err));
db.once("open", () => console.log("Connected to MongoDB"));

module.exports = db;
