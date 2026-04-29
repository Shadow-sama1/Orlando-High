const express = require('express');
const { createResult, getResultsByStudent, getAllResults, updateResult, deleteResult, downloadReport } = require('../controllers/results');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

const router = express.Router();

router.post('/', auth, role('staff', 'admin'), createResult);
router.get('/student/:id', auth, getResultsByStudent);
router.get('/all', auth, role('admin'), getAllResults);
router.put('/:id', auth, role('staff', 'admin'), updateResult);
router.delete('/:id', auth, role('staff', 'admin'), deleteResult);
router.get('/download/:id', auth, downloadReport);

module.exports = router;