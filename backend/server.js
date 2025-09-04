const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const urlRoutes = require("./routes/urlRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/urlshortener", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// API routes
app.use("/api", urlRoutes);

// Serve React frontend from build folder
app.use(express.static(path.join(__dirname, "../build")));

// Fix for Express 5 wildcard
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../build", "index.html"));
});

// Start server
app.listen(5000, () => console.log("Server running at http://localhost:5000"));
