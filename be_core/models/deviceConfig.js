const mongoose = require("mongoose");

const deviceConfigSchema = new mongoose.Schema({
  deviceId: String,
  wifiSSID: String,
  wifiPassword: String,
  sendInterval: Number,
});

module.exports = mongoose.model("DeviceConfig", deviceConfigSchema);
