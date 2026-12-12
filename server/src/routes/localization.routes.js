const express = require('express');
const { translateTextBatch } = require('../controllers/localization.controller');
const router = express.Router();
const { rateLimit } = require('express-rate-limit');
const translationLimiter = rateLimit({ windowMs: 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false });
router.post('/translate', translationLimiter, translateTextBatch);
module.exports = router;
