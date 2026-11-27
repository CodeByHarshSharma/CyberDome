import type { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import { messageToGroqRole } from "@langchain/groq";
import type { N } from "langchain";


function readUserId(req: Request): string | null {
    const token = req.cookies?.token
    if(typeof token !== 'string') return null

    try{
        const payload = jwt.verify(token, config.JWT_SECRET)
        if(typeof payload === 'object' && typeof payload.id === 'string'){
            return payload.id
        }
    }
    catch{}

    return null
}


export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const userId = readUserId(req)

    if(!userId) {
        return res.status(401).json({
            message: "User not signed in",
            success: false
        })
    }

    res.locals.userId = userId
    next()
}

export function optionalAuth(req: Request, res: Response, next: NextFunction) {
    const userId = readUserId(req)

    if(userId) res.locals.userId = userId
    next()
}