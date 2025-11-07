const express = require("express");
const router = express.Router();
const Telemetry = require("../models/telemetry");

// Endpoint nhận dữ liệu từ ThingsBoard REST API Call
router.post("/webhook", async (req, res) => {
  try {
    const body = req.body;
    console.log("Received data:", body);

    const telemetry = new Telemetry({
      device: body.device || "Unknown",
      ts: body.ts || Date.now(),
      data: body.data || {},
    });

    await telemetry.save();
    res.status(200).json({ status: "saved", data: telemetry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Endpoint xem toàn bộ dữ liệu
router.get("/telemetry", async (req, res) => {
  const data = await Telemetry.find().sort({ ts: -1 }).limit(20);
  res.json(data);
});

module.exports = router;
