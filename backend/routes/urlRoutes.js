const express = require("express");
const { shortenUrl, getStats, redirectUrl } = require("../controllers/urlController");

const router = express.Router();

router.post("/shorten", shortenUrl);  
router.get("/stats", getStats);       
router.get("/:code", redirectUrl);    

module.exports = router;
