/**
 * Routes Bootstrapper
 * 
 * RESPONSIBILITY: Central router initialization and mounting for the application
 * OWNER: Backend Team
 * DEPENDENCIES: Service container, admin route modules, express
 */

'use strict';

const serviceContainer = require('../config/serviceContainer');
const createFeeBumpRouter = require('../routes/admin/feeBump');
const featureFlagsAdminRouter = require('../routes/admin/featureFlags');
const adminRoutes = require('../routes/admin');

/**
 * List of admin route configuration entries
 */
const ADMIN_ROUTES = [
  { path: '/admin/transactions', getRouter: () => createFeeBumpRouter(serviceContainer.getFeeBumpService()) },
  { path: '/admin/feature-flags', getRouter: () => featureFlagsAdminRouter },
  { path: '/admin', getRouter: () => adminRoutes }
];

/**
 * Register all admin routes into the Express application instance
 * @param {import('express').Application} app
 */
function registerAdminRoutes(app) {
  ADMIN_ROUTES.forEach(({ path, getRouter }) => {
    app.use(path, getRouter());
  });
}

module.exports = {
  ADMIN_ROUTES,
  registerAdminRoutes,
  createFeeBumpRouter,
  featureFlagsAdminRouter,
  adminRoutes
};
