const Url = require("../models/url");
const { nanoid } = require("nanoid");
const QRCode = require("qrcode");
const validator = require("validator");
// Create short URL
// Create a new short URL
exports.shortenURL = async (req, res) => {
  try {

    const { originalUrl, customCode, expiration } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        message: "Original URL is required",
      });
    }

    if (!validator.isURL(originalUrl)) {
      return res.status(400).json({
        message: "Invalid URL"
      });
    }

    const shortCode = customCode || nanoid(6);

    const existing = await Url.findOne({ shortCode });

    if (existing) {
      return res.status(400).json({
        message: "Custom code already exists",
      });
    }

    // Create expiry date
    let expiryDate = new Date();

    expiryDate.setDate(
      expiryDate.getDate() + Number(expiration || 1)
    );

    console.log("Logged in user:", req.user);

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      user: req.user.id,
      expiresAt: expiryDate
    });

    res.status(201).json({
      message: "Short URL Created Successfully",
      data: newUrl,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Redirect to original URL and update visit count
exports.redirectURL = async (req, res) => {
  try {
    const shortCode = req.params.shortCode.trim();

    console.log("Searching for:", shortCode);

    const url = await Url.findOne({ shortCode });
    

    console.log("Found URL:", url);

    if (!url) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }
    if (new Date() > url.expiresAt) {
    return res.status(410).json({
        message: "URL Expired"
    });
}
    url.clicks++;
    await url.save();

    return res.redirect(url.originalUrl);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};
// Get URL analytics
exports.getAnalytics = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    res.status(200).json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt: url.createdAt,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Generate QR code for shortened URL
exports.generateQRCode = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    const shortUrl = `http://localhost:5000/${shortCode}`;

    const qrImage = await QRCode.toDataURL(shortUrl);

    res.status(200).json({
      shortUrl,
      qrCode: qrImage,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getMyUrls = async (req, res) => {
    try {

        const urls = await Url.find({
            user: req.user.id
        });

        res.status(200).json(urls);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};