const express = require('express');
const { createEnrollment, getEnrollments, getEnrollmentsByStudent, getEnrollmentsByCourse, updateEnrollment, deleteEnrollment } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, createEnrollment);
router.get('/', protect, allowRoles('admin'), getEnrollments);
router.get('/student/:studentId', protect, getEnrollmentsByStudent);
router.get('/course/:courseId', protect, allowRoles('admin'), getEnrollmentsByCourse);
router.put('/:id', protect, allowRoles('admin'), updateEnrollment);
router.delete('/:id', protect, allowRoles('admin'), deleteEnrollment);

module.exports = router;
