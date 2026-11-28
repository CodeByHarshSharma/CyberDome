import { Router } from 'express';
import { checkDb } from '../middleware/database.middleware.js';
import { optionalAuth } from '../middleware/auth.middleware.js';
import authRouter from './auth.routes.js';
import chatRouter from './chat.routes.js';
import arenaRouter from './arena.routes.js';

const router = Router()

router.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' })
})
router.get('/', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'CyberDome API is running'
    })
})

router.use('/api', checkDb)
router.use('/api/auth', authRouter)
router.use('/api/chat', chatRouter)

router.use('/invoke', optionalAuth, arenaRouter)

export default router;