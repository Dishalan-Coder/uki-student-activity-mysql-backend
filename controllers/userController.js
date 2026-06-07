const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.status(200).json({ success: true, count: users.length, data: users });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
  res.status(200).json({ success: true, data: user });
});

const updateUser = asyncHandler(async (req, res) => {
  const existing = await User.findById(req.params.id);
  if (!existing) return res.status(404).json({ success: false, message: 'User not found.' });

  const data = { ...existing, ...req.body };
  const updated = await User.update(req.params.id, data);
  res.status(200).json({ success: true, message: 'User updated successfully.', data: updated });
});

const deleteUser = asyncHandler(async (req, res) => {
  const deleted = await User.remove(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'User not found.' });
  res.status(200).json({ success: true, message: 'User deleted successfully.' });
});

module.exports = { getUsers, getUserById, updateUser, deleteUser };














// User management module