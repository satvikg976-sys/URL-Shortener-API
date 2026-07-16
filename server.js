const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests. Try again later."
});
const urlRoutes = require("./routes/urlRoutes");
const authRoutes = require("./routes/authRoutes");
app.use(cors());
app.use(limiter);
app.use(express.json());

app.use("/api", urlRoutes);
app.use("/api/auth", authRoutes);

app.use("/", urlRoutes);
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("🚀 URL Shortener API is Running Successfully!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});