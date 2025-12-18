const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const menuRoutes = require("./routes/menu");
const touristRoutes = require("./routes/tourist");
const contactRoutes = require("./routes/contact");
const lodgeRoutes = require("./routes/lodge");

const app = express();

// === Middleware ===
app.use(express.json());

// CORS – for dev you can allow all; for prod you can restrict
app.use(
  cors({
    origin: "*", // change to specific domain when hosting if needed
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
  })
);

// Basic health check
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "RELISH API",
    environment: process.env.NODE_ENV || "development",
    time: new Date().toISOString()
  });
});

// === Routes ===
app.use("/api/menu", menuRoutes);      // read-only menu + drinks
app.use("/api/tourist", touristRoutes); // read-only tourist info
app.use("/api/contact", contactRoutes); // contact enquiries
app.use("/api/lodge", lodgeRoutes);     // lodge enquiries

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler (optional)
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ RELISH backend running at http://localhost:${PORT}`);
});
