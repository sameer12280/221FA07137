const { nanoid } = require("nanoid");
const Url = require("../models/Url");
exports.shortenUrl = async (req, res) => {
  try {
    const { longUrl, validity, shortcode } = req.body;
    const code = shortcode || nanoid(6);
    const shortUrl = `http://localhost:5000/${code}`;
    const expiry = new Date(Date.now() + (validity || 30) * 60000);

    const newUrl = new Url({ longUrl, shortUrl, shortcode: code, expiry });
    await newUrl.save();

    res.json(newUrl);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
exports.getStats = async (req, res) => {
  try {
    const urls = await Url.find();
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: "Cannot fetch stats" });
  }
};
exports.redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortcode: code });

    if (!url) return res.status(404).send("URL not found!");
    if (url.expiry < new Date()) return res.status(410).send("URL expired!");
    url.clicks++;
    url.clickDetails.push({
      timestamp: new Date(),
      source: req.headers["user-agent"] || "unknown",
    });
    await url.save();

    res.redirect(url.longUrl);
  } catch (err) {
    res.status(500).json({ error: "Redirect failed" });
  }
};
