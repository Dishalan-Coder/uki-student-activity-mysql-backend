const express = require('express');
const { createAttendance, getAttendance, getAttendanceById, getAttendanceByStudent, getAttendanceByCourse, updateAttendance, deleteAttendance } = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, allowRoles('admin'), createAttendance);
router.get('/', protect, allowRoles('admin'), getAttendance);
router.get('/student/:studentId', protect, getAttendanceByStudent);
router.get('/course/:courseId', protect, allowRoles('admin'), getAttendanceByCourse);
router.get('/:id', protect, allowRoles('admin'), getAttendanceById);
router.put('/:id', protect, allowRoles('admin'), updateAttendance);
router.delete('/:id', protect, allowRoles('admin'), deleteAttendance);

module.exports = router;
