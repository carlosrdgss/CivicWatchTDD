import express from 'express';
import { requireAdmin } from '../../middlewares/auth.middleware.js';
import { dashboard } from './admin.controller.js';
const router = express.Router();
router.get('/dashboard', requireAdmin, dashboard);
export default router;
