import type { Request, Response, CookieOptions } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import userModel, { type UserDocument } from '../models/user.model.js';

const baseCookie: CookieOptions = {
    httpOnly: true,
    secure: config.IS_PROD,
    sameSite: 'lax',
    path: '/'
}

function setAuthCookie(res: Response, user: UserDocument) {
    const token = jwt.sign({
        id: user._id.toString()
    }, config.JWT_SECRET, { expiresIn: '7d' })

    res.cookie('token', token, {
        ...baseCookie,
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
}

function guestUser(user: UserDocument) {
    return {
        id: user._id.toString(),
        email: user.email,
        fullName: user.fullName
    }
}

export async function register(req: Request, res: Response) {
    const { email, password, fullName } = req.body

    try {
        const existing = await userModel.findOne({
            email: String(email).toLowerCase()
        })

        if (existing) {
            return res.status(409).json({
                message: "A user with this email is already registered",
                success: false
            })
        }

        const user = await userModel.create({
            email,
            password,
            fullName
        })

        setAuthCookie(res, user)

        res.status(201).json({
            message: "Account Created Successfully",
            success: true,
            user: guestUser(user)
        })
    }
    catch (error) {
        if ((error as { code?: number }).code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A user with this email is already registered"
            })
        }
        throw error
    }
}


export async function login(req: Request, res: Response) {
    const { email, password } = req.body

    const user = await userModel.findOne({
        email: String(email).toLowerCase()
    }).select('+password')

    if(!user) {
        return res.status(401).json({
            success:false,
            message: 'Invalid Credentials'
        })
    }

    if(!user.password){
        return res.status(401).json({
            success: false,
            message: "This account uses Google sign-in. Choose Google instead"
        })
    }

    const isMatch = await user.comparePassword(String(password))

    if(!isMatch) {
        return res.status(401).json({
            success: false,
            message: "Invalid Credentials"
        })
    }

    setAuthCookie(res, user)

    res.status(200).json({
        message: "User Signed in successfully",
        user: guestUser(user)
    })

}


export async function logout(_req: Request, res:Response) {
    res.clearCookie('token', baseCookie)

    res.status(200).json({
        success: true,
        message: "User Logged out successfully"
    })
}


export async function me(_req: Request, res: Response){
    const user = await userModel.findById(res.locals.userId)

    if(!user) {
        res.clearCookie('token', baseCookie)
        return res.status(401).json({
            message: "User not signed in",
            success: false
        })
    }

    res.status(200).json({
        user:guestUser(user),
        success: true
    })
}


export async function googleCallback(req: Request, res: Response) {
    const user = req.user as unknown as UserDocument | undefined

    if(!user) {
        return res.redirect('/login?error=google')
    }

    setAuthCookie(res, user)

    res.redirect('/')
}