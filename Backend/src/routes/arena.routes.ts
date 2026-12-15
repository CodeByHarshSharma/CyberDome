import { Router } from "express";
import { runArena } from "../controllers/arena.controller.js";
import { invokeRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router()

router.post('/', invokeRateLimit, runArena)

export default router
