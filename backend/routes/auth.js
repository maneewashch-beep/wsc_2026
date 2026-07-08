const express = require('express');
const router = express.Router();
const ACtrl = require('../controller/authController')

router.post('/login', ACtrl.login);
router.post('/logout', ACtrl.logout);
router.get('/config', ACtrl.getConfig);

module.exports = router;