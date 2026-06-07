const TaskSubmission = require('../models/TaskSubmission');
const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');

const createSubmission = asyncHandler(async (req, res) => {
  const { taskId, submissionText, submissionLink } = req.body;
  if (!taskId || (!submissionText && !submissionLink)) {
    return res.status(400).json({ success: false, message: 'taskId and a submissionText or submissionLink are required.' });
  }

  const task = await Task.findById(taskId);
  if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });

  const submission = await TaskSubmission.create({
    studentId: req.user.id,
    taskId,
    courseId: task.courseId,
    submissionText,
    submissionLink,
  });
  res.status(201).json({ success: true, message: 'Task submitted successfully.', data: submission });
});

const getSubmissions = asyncHandler(async (req, res) => {
  const submissions = await TaskSubmission.findAll();
  res.status(200).json({ success: true, count: submissions.length, data: submissions });
});

const getSubmissionsByStudent = asyncHandler(async (req, res) => {
  const studentId = Number(req.params.studentId);
  if (req.user.role === 'student' && req.user.id !== studentId) {
    return res.status(403).json({ success: false, message: 'Students can view only their own submissions.' });
  }
  const submissions = await TaskSubmission.findByStudent(studentId);
  res.status(200).json({ success: true, count: submissions.length, data: submissions });
});

const getSubmissionsByTask = asyncHandler(async (req, res) => {
  const submissions = await TaskSubmission.findByTask(req.params.taskId);
  res.status(200).json({ success: true, count: submissions.length, data: submissions });
});

const reviewSubmission = asyncHandler(async (req, res) => {
  const existing = await TaskSubmission.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Submission not found.' });
  const updated = await TaskSubmission.updateReview(req.params.id, req.body);
  res.status(200).json({ success: true, message: 'Submission reviewed successfully.', data: updated });
});

const deleteSubmission = asyncHandler(async (req, res) => {
  const deleted = await TaskSubmission.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Submission not found.' });
  res.status(200).json({ success: true, message: 'Submission deleted successfully.' });
});

module.exports = { createSubmission, getSubmissions, getSubmissionsByStudent, getSubmissionsByTask, reviewSubmission, deleteSubmission };







































// Task submission and result management module