import express from 'express';
import * as c from './comment.controller.js';
import { requireAuth, requireAdmin } from '../../middlewares/auth.middleware.js';
const router = express.Router();
router.post('/comments', requireAuth, c.comment);
router.post('/notes', requireAuth, c.note);
router.patch('/comments/:id/moderate', requireAdmin, c.moderate);
export default router;
