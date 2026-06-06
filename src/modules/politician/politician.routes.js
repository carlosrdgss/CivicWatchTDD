import express from 'express';
import * as c from './politician.controller.js';
import { requireAdmin } from '../../middlewares/auth.middleware.js';
const router = express.Router();
router.get('/', c.list);
router.post('/', requireAdmin, c.create);
router.put('/:id', requireAdmin, c.update);
router.delete('/:id', requireAdmin, c.remove);
export default router;
