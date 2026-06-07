const Enrollment = require('../models/Enrollment');
const asyncHandler = require('../utils/asyncHandler');

const createEnrollment = asyncHandler(async (req, res) => {
  const studentId = req.user.role === 'student' ? req.user.id : req.body.studentId;
  const { courseId, enrollmentDate, status } = req.body;

  if (!studentId || !courseId) {
    return res.status(400).json({ success: false, message: 'studentId and courseId are required.' });
  }

  const enrollment = await Enrollment.create({ studentId, courseId, enrollmentDate, status });
  res.status(201).json({ success: true, message: 'Enrollment created successfully.', data: enrollment });
});

const getEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.findAll();
  res.status(200).json({ success: true, count: enrollments.length, data: enrollments });
});

const getEnrollmentsByStudent = asyncHandler(async (req, res) => {
  const studentId = Number(req.params.studentId);
  if (req.user.role === 'student' && req.user.id !== studentId) {
    return res.status(403).json({ success: false, message: 'Students can view only their own enrollments.' });
  }
  const enrollments = await Enrollment.findByStudent(studentId);
  res.status(200).json({ success: true, count: enrollments.length, data: enrollments });
});

const getEnrollmentsByCourse = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.findByCourse(req.params.courseId);
  res.status(200).json({ success: true, count: enrollments.length, data: enrollments });
});

const updateEnrollment = asyncHandler(async (req, res) => {
  const existing = await Enrollment.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Enrollment not found.' });
  const updated = await Enrollment.update(req.params.id, { ...existing, ...req.body });
  res.status(200).json({ success: true, message: 'Enrollment updated successfully.', data: updated });
});

const deleteEnrollment = asyncHandler(async (req, res) => {
  const deleted = await Enrollment.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Enrollment not found.' });
  res.status(200).json({ success: true, message: 'Enrollment deleted successfully.' });
});

module.exports = { createEnrollment, getEnrollments, getEnrollmentsByStudent, getEnrollmentsByCourse, updateEnrollment, deleteEnrollment };











// Enrollment management module