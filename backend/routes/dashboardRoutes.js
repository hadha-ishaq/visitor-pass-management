const express = require("express");
const { requireAuth } = require("../middleware/requireAuth");
const { overview } = require("../controllers/DashboardController");
const router = express.Router();

// Dashboard overview
router.get("/", requireAuth(["admin"]), overview);

module.exports = router;
