const mongoose = require("mongoose");

const telemetrySchema = new mongoose.Schema({
  device: String,
  ts: { type: Number, default: Date.now },
  data: Object,
});

module.exports = mongoose.model("Telemetry", telemetrySchema);
