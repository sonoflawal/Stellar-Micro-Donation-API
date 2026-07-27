/**
 * Auth Middleware - Admin Authentication & Authorization
 * 
 * RESPONSIBILITY: Admin token and permission verification middleware
 * OWNER: Security Team
 * DEPENDENCIES: RBAC middleware, API key middleware
 */

'use strict';

const { checkPermission, requireAdmin } = require('./rbac');
const requireApiKey = require('./apiKey');
const { PERMISSIONS } = require('../utils/permissions');

/**
 * Middleware enforcing admin verification for admin routes
 */
const verifyAdmin = checkPermission(PERMISSIONS.ADMIN_ALL);

module.exports = {
  verifyAdmin,
  requireAdmin,
  requireApiKey,
  authMiddleware: verifyAdmin
};
