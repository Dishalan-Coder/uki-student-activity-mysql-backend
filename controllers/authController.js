const bcrypt = require('bcryptjs');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

const register = asyncHandler(async (req, res) => {
  const { studentId, name, email, password, phone, address, batch, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
  }

  const existingUser = await User.findByEmail(email);
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'Email already registered.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    studentId,
    name,
    email,
    password: hashedPassword,
    phone,
    address,
    batch,
    role: role || 'student',
  });

  res.status(201).json({ success: true, message: 'Registration successful.', data: user });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const userWithPassword = await User.findByEmail(email);
  if (!userWithPassword) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const isMatch = await bcrypt.compare(password, userWithPassword.password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const user = await User.findById(userWithPassword.id);
  const token = generateToken(user);

  res.status(200).json({ success: true, message: 'Login successful.', token, data: user });
});

const profile = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
});

module.exports = { register, login, profile };























// Authentication module: register, login, and profile