import { Router } from "express";
import { runArena } from "../controllers/arena.controller.js";

const router = Router()

router.post('/', runArena)

export default router