import type { Request, Response } from "express";
import useGraph from '../services/graph.service.js';
import { saveChat } from "../services/chat.service.js";


export async function runArena(req: Request, res: Response) {
    const input = req.body?.input

    if(typeof input !== "string" || !input.trim()) {
        return res.status(400).json({
            message: "Input is required",
            success: false
        })
    }

    const prompt = input.trim()

    try{
        const { solution_1_failed, solution_2_failed, ...result } = await useGraph(prompt)

        let chat = null
        const userId = res.locals.userId

        if(typeof userId === 'string' && !solution_1_failed && !solution_2_failed) {
            try{
                chat = await saveChat(userId, prompt, result)
            }
            catch(error) {
                console.error("Saving chat failed:", error)
            }
        }

        res.status(200).json({
            message: "Graph executed successfully",
            success: true,
            result,
            chat
        })
    }
    catch(error) {
        console.error("Graph execution failed:", error)

        res.status(500).json({
            success: false,
            message: "Something went wrong while running the arena"
        })
    }
}