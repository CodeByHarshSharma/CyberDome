import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import routes from './routes/index.js'
import { Fallback, notFound } from './middleware/fallback.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';


const app = express()
// Vercel supplies the client IP through its trusted proxy.
if (process.env.VERCEL) app.set('trust proxy', 1)

const moduleDir = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(moduleDir, '../public')
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
}))
app.use(express.static(publicDir))
app.use(passport.initialize())

app.use(routes)

app.use(Fallback)
app.use(notFound)
app.use(errorHandler)

export default app