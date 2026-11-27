import { Router } from 'express';
import { checkDb } from '../middleware/database.middleware.js';
import authRouter from './auth.routes.js';
import arenaRouter from './arena.routes.js';

const router = Router()

router.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' })
})

router.use('/api', checkDb)
router.use('/api/auth', authRouter)

router.use('/invoke', arenaRouter)

export default router;