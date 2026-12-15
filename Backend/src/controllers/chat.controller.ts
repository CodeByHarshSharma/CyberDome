import type { Request, Response } from 'express';
import chatModel from '../models/chat.model.js';
import { isValidObjectId } from 'mongoose';

const notFound = (res: Response) =>
    res.status(404).json({
        success: false,
        message: "Chat not found"
    })

export async function listChat(_req: Request, res: Response) {
    const chats = await chatModel.find({ user: res.locals.userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .select('title createdAt')
        .lean()

    res.status(200).json({
        success: true,
        chats: chats.map((c) => ({
            id: c._id.toString(),
            title: c.title,
            createdAt: c.createdAt
        }))
    })
}


export async function getChat(req: Request, res: Response){
    const chatId = String(req.params.chatId)

    if(!isValidObjectId(chatId)){
        return notFound(res)
    }

    const chat = await chatModel.findOne({
        _id: chatId,
        user: res.locals.userId
    }).lean()


    if(!chat){
        return notFound(res)
    }

    res.status(200).json({
        success: true,
        chat: {
            id: chat._id.toString(),
            prompt: chat.prompt,
            createdAt: chat.createdAt,
            result: {
                solution_1: chat.solution_1,
                solution_2: chat.solution_2,
                judge_recommendation: chat.judge
            }
        }
    })
}


export async function deleteChat(req: Request, res: Response){
    const chatId = String(req.params.chatId)

    if(!isValidObjectId(chatId)){
        return notFound(res)
    }

    const chat = await chatModel.findOneAndDelete({
        _id: chatId,
        user: res.locals.userId
    })

    if(!chat){
        return notFound(res)
    }

    res.status(200).json({
        message: 'Chat deleted',
        success:  true
    })
}