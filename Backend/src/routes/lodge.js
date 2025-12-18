const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs-extra");
const axios = require("axios");

const ENQUIRIES_PATH = path.join(__dirname, "..", "..", "data", "enquiries.json");

async function readEnquiriesFile() {
  try {
    const exists = await fs.pathExists(ENQUIRIES_PATH);
    if (!exists) {
      const initial = { contactEnquiries: [], lodgeEnquiries: [] };
      await fs.writeJson(ENQUIRIES_PATH, initial, { spaces: 2 });
      return initial;
    }
    const data = await fs.readJson(ENQUIRIES_PATH);
    if (!data.contactEnquiries) data.contactEnquiries = [];
    if (!data.lodgeEnquiries) data.lodgeEnquiries = [];
    return data;
  } catch (err) {
    console.error("Error reading enquiries file:", err);
    throw err;
  }
}

async function writeEnquiriesFile(data) {
  try {
    await fs.writeJson(ENQUIRIES_PATH, data, { spaces: 2 });
  } catch (err) {
    console.error("Error writing enquiries file:", err);
    throw err;
  }
}

// POST /api/lodge/enquiry
router.post("/enquiry", async (req, res) => {
  const { name, contact, roomType, checkIn, checkOut, message } = req.body || {};

  if (!name || !contact || !roomType || !checkIn || !checkOut) {
    return res.status(400).json({
      error: "Name, contact, roomType, checkIn, and checkOut are required."
    });
  }

  const enquiry = {
    id: `lodge-${Date.now()}`,
    name,
    contact,
    roomType,
    checkIn,
    checkOut,
    message: message || null,
    createdAt: new Date().toISOString()
  };

  try {
    // 1. Save to local JSON (Backup)
    const data = await readEnquiriesFile();
    data.lodgeEnquiries.push(enquiry);
    await writeEnquiriesFile(data);
    console.log("🏨 New lodge enquiry saved locally:", enquiry);

    // 2. Forward to Google Sheets (if URL configured)
    if (process.env.GOOGLE_SCRIPT_URL) {
      try {
        // Create a combined object or structure it as the sheet expects.
        // Assuming the sheet endpoint is smart enough to handle new fields or a raw JSON payload,
        // but strictly speaking Apps Script `doPost(e)` reads `e.postData.contents`.
        // If using FormData on frontend, Apps Script usually parses `e.parameter`.
        // Sending JSON from axios puts it in `e.postData.contents`.
        // We'll send the raw body which covers most "JSON payload" setups in Apps Script.
        await axios.post(process.env.GOOGLE_SCRIPT_URL, req.body);
        console.log("✅ Forwarded to Google Sheets");
      } catch (sheetErr) {
        console.error("⚠️ Failed to forward to Google Sheets:", sheetErr.message);
      }
    }

    return res.json({
      success: true,
      message: "Your lodge enquiry has been recorded. We will contact you shortly."
    });
  } catch (err) {
    console.error("Error processing enquiry:", err);
    return res
      .status(500)
      .json({ error: "Failed to save your enquiry. Please try again later." });
  }
});

module.exports = router;
