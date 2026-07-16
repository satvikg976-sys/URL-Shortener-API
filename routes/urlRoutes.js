const express = require("express");
const router = express.Router();

const {
    shortenURL,
    redirectURL,
    getAnalytics,
    generateQRCode,
     getMyUrls
} = require("../controllers/urlController");
const { protect } = require("../middleware/authMiddleware");
router.post("/shorten", protect, shortenURL);

router.get("/analytics/:shortCode", protect, getAnalytics);

router.get("/qr/:shortCode", protect, generateQRCode);
router.get("/myurls", protect, getMyUrls);

router.get("/:shortCode", redirectURL);

module.exports = router;