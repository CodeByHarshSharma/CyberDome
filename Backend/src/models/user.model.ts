import mongoose, { Schema, model, type Model, type HydratedDocument} from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser {
    email: string,
    password?: string,
    fullName: string,
    googleId?: string
}

interface IUserMethods {
    comparePassword(candidate: string): Promise<boolean>
}

type UserModel = Model<IUser, {}, IUserMethods>
export type UserDocument = HydratedDocument<IUser, IUserMethods>

const userSchema = new Schema<IUser, UserModel, IUserMethods>({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        select: false
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    }
}, { timestamps: true })

userSchema.pre('save', async function () {
    if (!this.isModified('password') || !this.password) return
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword = async function (this: UserDocument, candidate: string) {
    if(!this.password) return false
    return bcrypt.compare(candidate, this.password)
}

export default (mongoose.models.User as UserModel | undefined) ?? model<IUser, UserModel> ("User", userSchema)