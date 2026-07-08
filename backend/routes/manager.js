const express = require('express');
const router = express.Router();
const mctrl = require('../controller/managerController');
const { verifyToken, authorize } = require('../middleware/authMiddleware');

const isMan = authorize(['manager'])
router.get('/statistic/summary', verifyToken, isMan, mctrl.getSummary)
router.get('/statistic/ranking', verifyToken, isMan, mctrl.getRanking)
router.get('/statistic/status', verifyToken, isMan, mctrl.getStatus)
router.get('/report',verifyToken, isMan, mctrl.getReport )

module.exports = router;