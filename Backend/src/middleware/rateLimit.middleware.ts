import { rateLimit } from 'express-rate-limit';

export const invokeRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) => {
        const retryAfter = Number(res.getHeader('Retry-After'))
        const minutes = Math.max(1, Math.ceil(retryAfter / 60))

        res.status(429).json({
            message: `Too many arena requests. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
            success: false,
            retryAfter
        })
    }
})
