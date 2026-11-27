import type { Request, Response } from "express";
import useGraph from '../services/graph.service.js';
import { success } from "zod";

export async function runArena(req: Request, res: Response) {
    const input = req.body?.input

    if(typeof input !== "string" || !input.trim()) {
        return res.status(400).json({
            message: "Input is required",
            success: false
        })
    }

    try{
        const result = await useGraph(input.trim())

        res.status(200).json({
            message: "Graph executed successfully",
            success: true,
            result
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