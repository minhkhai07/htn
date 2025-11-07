const express = require("express");
const router = express.Router();

const telemetry = require("./telemetry");
const config = require("./config");

router.use("/v1/coreiot", telemetry);
router.use("/v1/coreiot", config);

module.exports = router;
