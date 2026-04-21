const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  markAttendance,
  getAttendance,
  getPercentage
} = require("../controllers/attendanceController");

router.post("/mark", auth, markAttendance);
router.get("/:id", auth, getAttendance);
router.get("/percentage/:id", auth, getPercentage);

module.exports = router;