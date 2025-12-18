const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs-extra");

const ENQUIRIES_PATH = path.join(__dirname, "..", "data", "enquiries.json");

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

// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, phone, subject, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Name, email and message are required."
    });
  }

  const enquiry = {
    id: `contact-${Date.now()}`,
    name,
    email,
    phone: phone || null,
    subject: subject || "General enquiry",
    message,
    createdAt: new Date().toISOString()
  };

  try {
    const data = await readEnquiriesFile();
    data.contactEnquiries.push(enquiry);
    await writeEnquiriesFile(data);

    console.log("📩 New contact enquiry:", enquiry);

    return res.json({
      success: true,
      message: "Your message has been received. We'll get back to you soon."
    });
  } catch (err) {
    return res
      .status(500)
      .json({ error: "Failed to save your enquiry. Please try again later." });
  }
});

module.exports = router;
