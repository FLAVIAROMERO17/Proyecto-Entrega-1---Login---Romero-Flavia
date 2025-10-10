const express = require('express');
const router = express.Router();
const passwordController = require('../controllers/password.controller');

router.post('/request-reset', passwordController.requestPasswordReset);
router.post('/perform-reset', passwordController.performPasswordReset);

module.exports = router;
