/**
 * i18n Admin Controller
 * 
 * RESPONSIBILITY: Admin controller for managing internationalization messages and languages
 * OWNER: Backend Team
 * DEPENDENCIES: i18n utility
 */

'use strict';

const i18nUtil = require('../../utils/i18n');

// In-memory translation store for runtime admin management
const messagesStore = {
  en: require('../../i18n/en'),
  es: require('../../i18n/es'),
  fr: require('../../i18n/fr'),
  pt: require('../../i18n/pt'),
};

const supportedLanguages = new Set(i18nUtil.SUPPORTED_LANGUAGES || ['en', 'es', 'fr', 'pt']);

/**
 * GET /admin/i18n/messages
 * Retrieve messages for a specific language or all languages
 */
async function getMessages(req, res, next) {
  try {
    const { lang } = req.query;
    if (lang) {
      return res.json({
        success: true,
        data: {
          lang,
          messages: messagesStore[lang] || {}
        }
      });
    }
    return res.json({
      success: true,
      data: {
        messages: messagesStore,
        supportedLanguages: Array.from(supportedLanguages)
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /admin/i18n/messages
 * Update or add a message translation key
 */
async function updateMessage(req, res, next) {
  try {
    const { lang, key, value } = req.body || {};
    if (!lang || !key || value === undefined) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'lang, key, and value are required' }
      });
    }
    if (!messagesStore[lang]) {
      messagesStore[lang] = {};
    }
    messagesStore[lang][key] = value;
    return res.json({
      success: true,
      data: {
        lang,
        key,
        value,
        updatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /admin/i18n/languages
 * Add a new supported language
 */
async function addLanguage(req, res, next) {
  try {
    const { lang, name } = req.body || {};
    if (!lang) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'lang parameter is required' }
      });
    }
    supportedLanguages.add(lang);
    if (!messagesStore[lang]) {
      messagesStore[lang] = {};
    }
    return res.status(201).json({
      success: true,
      data: {
        lang,
        name: name || lang,
        supportedLanguages: Array.from(supportedLanguages)
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getMessages,
  updateMessage,
  addLanguage
};
