const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  const { studentId, subject, date, status } = req.body;

  const record = await Attendance.create({
    studentId,
    subject,
    date,
    status
  });

  res.json(record);
};

exports.getAttendance = async (req, res) => {
  const data = await Attendance.find({
    studentId: req.params.id
  });

  res.json(data);
};

exports.getPercentage = async (req, res) => {
  const records = await Attendance.find({
    studentId: req.params.id
  });

  const total = records.length;
  const present = records.filter(r => r.status === "present").length;

  const percentage = total === 0 ? 0 : (present / total) * 100;

  res.json({ total, present, percentage });
};