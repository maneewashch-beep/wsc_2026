const express = require('express');
const router = express.Router();
const Cctrl = require('../controller/candidateController');
const { verifyToken, authorize } = require('../middleware/authMiddleware');

const isCandidate = authorize(['candidate'])
router.get('/tasks', verifyToken,isCandidate, Cctrl.getTasks)
router.get('/my-submission', verifyToken,isCandidate, Cctrl.getMysubmission)
router.post('/my-submission', verifyToken,isCandidate, Cctrl.createSubmission)
router.put('/my-submission', verifyToken,isCandidate, Cctrl.updateSubmission)
router.get('/my-result', verifyToken,isCandidate, Cctrl.getResult)

module.exports = router;