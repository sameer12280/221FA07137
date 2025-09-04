const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  longUrl: String,
  shortUrl: String,
  shortcode: String,
  expiry: Date,
  clicks: { type: Number, default: 0 },
  clickDetails: [{ timestamp: Date, source: String }],
});

module.exports = mongoose.model("Url", urlSchema);
