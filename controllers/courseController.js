const Course = require('../models/Course');
const asyncHandler = require('../utils/asyncHandler');

const createCourse = asyncHandler(async (req, res) => {
  const { courseId, courseName, duration, instructorName } = req.body;
  if (!courseId || !courseName || !duration || !instructorName) {
    return res.status(400).json({ success: false, message: 'courseId, courseName, duration and instructorName are required.' });
  }
  const course = await Course.create(req.body);
  res.status(201).json({ success: true, message: 'Course created successfully.', data: course });
});

const getCourses = asyncHandler(async (req, res) => {
  const courses = req.user.role === 'student' ? await Course.findActive() : await Course.findAll();
  res.status(200).json({ success: true, count: courses.length, data: courses });
});

const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
  res.status(200).json({ success: true, data: course });
});

const updateCourse = asyncHandler(async (req, res) => {
  const existing = await Course.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Course not found.' });
  const updated = await Course.update(req.params.id, { ...existing, ...req.body });
  res.status(200).json({ success: true, message: 'Course updated successfully.', data: updated });
});

const deleteCourse = asyncHandler(async (req, res) => {
  const deleted = await Course.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Course not found.' });
  res.status(200).json({ success: true, message: 'Course deleted successfully.' });
});

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };


































// Course management module