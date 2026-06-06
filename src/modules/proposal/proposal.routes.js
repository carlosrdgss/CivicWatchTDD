import express from 'express';
import * as c from './proposal.controller.js';
import { requireAuth, requireAdmin } from '../../middlewares/auth.middleware.js';
const router = express.Router();
router.post('/', requireAdmin, c.create);
router.post('/favorite', requireAuth, c.favorite);
export default router;
