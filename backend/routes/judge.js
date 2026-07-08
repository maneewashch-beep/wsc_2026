const express = require('express');
const router = express.Router();
const Judctrl = require('../controller/judgeController');
const { verifyToken, authorize } = require('../middleware/authMiddleware');

const isJud = authorize(['judge'])
router.get('/candidate', verifyToken, isJud, Judctrl.getCandidates)
router.get('/submissions', verifyToken, isJud, Judctrl.getSubmissions)
router.put('/sessions/start', verifyToken, isJud, Judctrl.StartSessions)
router.put('/sessions/close', verifyToken, isJud, Judctrl.CloseSessions)
router.post('/submissions/:id/recheck', verifyToken, isJud, Judctrl.recheckSubmission)
router.put('/submissions/:candidate_id/confirm', verifyToken, isJud, Judctrl.confirmCandidate)

module.exports = router;