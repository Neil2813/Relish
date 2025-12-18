const express = require("express");
const router = express.Router();

const touristData = require("../../data/tourist_attraction.json");

// GET /api/tourist → read-only
router.get("/", (req, res) => {
  try {
    res.json(touristData);
  } catch (error) {
    console.error("Error serving tourist data:", error);
    res.status(500).json({ error: "Failed to load tourist attractions" });
  }
});

module.exports = router;
