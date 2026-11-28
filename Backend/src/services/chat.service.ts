import connectToDb from "../config/database.js";
import chatModel, { type IJudge } from '../models/chat.model.js';


type ArenaResult = {
    solution_1: string;
    solution_2: string;
    judge_recommendation: IJudge | null
}

function makeTitle(prompt: string) {
    return prompt.replace(/\s+/g, ' ').trim().slice(0, 80)
}


export async function saveChat(userId: string, prompt: string, result: ArenaResult) {
    await connectToDb()

    const chat = await chatModel.create({
        user: userId,
        title: makeTitle(prompt),
        prompt,
        solution_1: result.solution_1,
        solution_2: result.solution_2,
        judge: result.judge_recommendation
    })


    const stale = await chatModel.find({ user: userId })
        .sort({ createdAt: -1 })
        .skip(50)
        .select('_id')
        .lean()

    if (stale.length > 0) {
        await chatModel.deleteMany({
            _id: {
                $in: stale.map((c) => c._id)
            }
        })
    }

    return {
        id: chat._id.toString(),
        title: chat.title,
        createdAt: chat.createdAt
    }
}