const express = require("express");
const router = express.Router();
const DeviceConfig = require("../models/deviceConfig");

// Cập nhật hoặc tạo mới cấu hình
router.post("/config", async (req, res) => {
  const { deviceId, wifiSSID, wifiPassword, sendInterval } = req.body;

  let config = await DeviceConfig.findOne({ deviceId });
  if (!config) {
    config = new DeviceConfig({ deviceId, wifiSSID, wifiPassword, sendInterval });
  } else {
    config.wifiSSID = wifiSSID;
    config.wifiPassword = wifiPassword;
    config.sendInterval = sendInterval;
  }
  await config.save();
  res.json({ status: "updated", config });
});

// Lấy cấu hình theo deviceId
router.get("/config/:id", async (req, res) => {
  const config = await DeviceConfig.findOne({ deviceId: req.params.id });
  if (!config) return res.status(404).json({ error: "Device not found" });
  res.json(config);
});

module.exports = router;
