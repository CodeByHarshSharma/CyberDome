import mongoose, { Schema, model, type Model, type Types} from "mongoose";


export interface IJudge {
    solution_1_score: number;
    solution_2_score: number;
    solution_1_reasoning: string;
    solution_2_reasoning: string;
}


export interface IChat {
    user: Types.ObjectId;
    title: string;
    prompt: string;
    solution_1: string;
    solution_2: string;
    judge: IJudge | null;
    createdAt?: Date;
}

const judgeSchema = new Schema<IJudge>({
    solution_1_score: {
        type: Number,
        required: true
    },
    solution_2_score: {
        type: Number,
        required: true
    },
    solution_1_reasoning: {
        type: String,
        default: ''
    },
    solution_2_reasoning: {
        type: String,
        default: ''
    }
}, { _id: false })

const chatSchema = new Schema<IChat>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    prompt: {
        type: String,
        required: true,
    },
    solution_1: {
        type: String,
        default: ''
    },
    solution_2: {
        type: String,
        default: ''
    },
    judge: {
        type: judgeSchema,
        default: null
    }
}, { timestamps: true })


chatSchema.index({ user:  1, createdAt: -1 })

export default (mongoose.models.chatModel as Model<IChat> | undefined) ?? model<IChat>('Chat', chatSchema)