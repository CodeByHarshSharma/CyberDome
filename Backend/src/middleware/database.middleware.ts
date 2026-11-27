import type { Request, Response, NextFunction } from 'express';
import connectToDb from '../config/database.js';

export async function checkDb(_req: Request, _res: Response, next: NextFunction) {
    await connectToDb()
    next()
}