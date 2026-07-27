/**
 * Admin i18n Router
 * 
 * RESPONSIBILITY: Admin endpoints for managing translations and supported languages
 * OWNER: Backend Team
 * DEPENDENCIES: Auth middleware, i18nController
 */

'use strict';

const express = require('express');
const router = express.Router();
const { verifyAdmin } = require('../middleware/auth');
const i18nController = require('../controllers/admin/i18nController');

// GET /admin/i18n/messages
router.get('/i18n/messages', verifyAdmin, i18nController.getMessages);

// PATCH /admin/i18n/messages
router.patch('/i18n/messages', verifyAdmin, i18nController.updateMessage);

// POST /admin/i18n/languages
router.post('/i18n/languages', verifyAdmin, i18nController.addLanguage);

module.exports = router;
