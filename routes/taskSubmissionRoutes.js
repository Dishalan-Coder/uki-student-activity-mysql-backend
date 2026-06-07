const express = require('express');
const { createSubmission, getSubmissions, getSubmissionsByStudent, getSubmissionsByTask, reviewSubmission, deleteSubmission } = require('../controllers/taskSubmissionController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, allowRoles('student'), createSubmission);
router.get('/', protect, allowRoles('admin'), getSubmissions);
router.get('/student/:studentId', protect, getSubmissionsByStudent);
router.get('/task/:taskId', protect, allowRoles('admin'), getSubmissionsByTask);
router.put('/:id', protect, allowRoles('admin'), reviewSubmission);
router.delete('/:id', protect, allowRoles('admin'), deleteSubmission);

module.exports = router;
