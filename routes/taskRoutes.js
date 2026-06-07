const express = require('express');
const { createTask, getTasks, getTaskById, getTasksByCourse, updateTask, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, getTasks);
router.get('/course/:courseId', protect, getTasksByCourse);
router.get('/:id', protect, getTaskById);
router.post('/', protect, allowRoles('admin'), createTask);
router.put('/:id', protect, allowRoles('admin'), updateTask);
router.delete('/:id', protect, allowRoles('admin'), deleteTask);

module.exports = router;
