const express = require("express");
const router = express.Router();

const menuData = require("../../data/relish_menu.json");

// GET /api/menu  → read-only
router.get("/", (req, res) => {
  try {
    res.json(menuData);
  } catch (error) {
    console.error("Error serving menu:", error);
    res.status(500).json({ error: "Failed to load menu" });
  }
});

module.exports = router;
