import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Request, Response, NextFunction } from 'express';

const moduleDir = path.dirname(fileURLToPath(import.meta.url))
const indexHtml = path.resolve(moduleDir, '../../public', 'index.html')

export function Fallback(req: Request, res: Response, next: NextFunction) {
    const isApi = req.path.startsWith('/api') || req.path === '/invoke' || req.path === '/health'

    if(req.method !== 'GET' || isApi) return next()
    
    res.sendFile(indexHtml, (err) => {
        if(err) next()
    })
}

export function notFound(req: Request, res: Response) {
    res.status(404).json({
        success: false,
        message: `No route for ${req.method} ${req.originalUrl}`
    })
}