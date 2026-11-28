import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { deleteChat, getChat, listChat } from '../controllers/chat.controller.js';

const router = Router()

router.use(requireAuth);

router.get('/', listChat)
router.get('/:chatId', getChat)
router.delete('/:chatId', deleteChat)

export default router