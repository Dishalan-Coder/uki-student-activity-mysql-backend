const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');

const createTask = asyncHandler(async (req, res) => {
  const { taskId, courseId, title, description, dueDate } = req.body;
  if (!taskId || !courseId || !title || !description || !dueDate) {
    return res.status(400).json({ success: false, message: 'taskId, courseId, title, description and dueDate are required.' });
  }
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, message: 'Task created successfully.', data: task });
});

const getTasks = asyncHandler(async (req, res) => {
  const tasks = req.user.role === 'student' ? await Task.findForStudent(req.user.id) : await Task.findAll();
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
  res.status(200).json({ success: true, data: task });
});

const getTasksByCourse = asyncHandler(async (req, res) => {
  const tasks = await Task.findByCourse(req.params.courseId);
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

const updateTask = asyncHandler(async (req, res) => {
  const existing = await Task.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Task not found.' });
  const updated = await Task.update(req.params.id, { ...existing, ...req.body });
  res.status(200).json({ success: true, message: 'Task updated successfully.', data: updated });
});

const deleteTask = asyncHandler(async (req, res) => {
  const deleted = await Task.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Task not found.' });
  res.status(200).json({ success: true, message: 'Task deleted successfully.' });
});

module.exports = { createTask, getTasks, getTaskById, getTasksByCourse, updateTask, deleteTask };






































// Task management module