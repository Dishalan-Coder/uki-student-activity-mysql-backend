const Attendance = require('../models/Attendance');
const asyncHandler = require('../utils/asyncHandler');

const createAttendance = asyncHandler(async (req, res) => {
  const { studentId, courseId, date, status } = req.body;
  if (!studentId || !courseId || !date || !status) {
    return res.status(400).json({ success: false, message: 'studentId, courseId, date and status are required.' });
  }
  const attendance = await Attendance.create(req.body);
  res.status(201).json({ success: true, message: 'Attendance marked successfully.', data: attendance });
});

const getAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.findAll();
  res.status(200).json({ success: true, count: records.length, data: records });
});

const getAttendanceById = asyncHandler(async (req, res) => {
  const record = await Attendance.findById(req.params.id);
  if (!record) return res.status(404).json({ success: false, message: 'Attendance record not found.' });
  res.status(200).json({ success: true, data: record });
});

const getAttendanceByStudent = asyncHandler(async (req, res) => {
  const studentId = Number(req.params.studentId);
  if (req.user.role === 'student' && req.user.id !== studentId) {
    return res.status(403).json({ success: false, message: 'Students can view only their own attendance.' });
  }
  const records = await Attendance.findByStudent(studentId);
  res.status(200).json({ success: true, count: records.length, data: records });
});

const getAttendanceByCourse = asyncHandler(async (req, res) => {
  const records = await Attendance.findByCourse(req.params.courseId);
  res.status(200).json({ success: true, count: records.length, data: records });
});

const updateAttendance = asyncHandler(async (req, res) => {
  const existing = await Attendance.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Attendance record not found.' });
  const updated = await Attendance.update(req.params.id, { ...existing, ...req.body });
  res.status(200).json({ success: true, message: 'Attendance updated successfully.', data: updated });
});

const deleteAttendance = asyncHandler(async (req, res) => {
  const deleted = await Attendance.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Attendance record not found.' });
  res.status(200).json({ success: true, message: 'Attendance deleted successfully.' });
});

module.exports = { createAttendance, getAttendance, getAttendanceById, getAttendanceByStudent, getAttendanceByCourse, updateAttendance, deleteAttendance };











// Attendance management module