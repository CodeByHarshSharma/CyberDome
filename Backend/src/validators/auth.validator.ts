import type { Request, Response, NextFunction } from "express";
import { body, validationResult } from 'express-validator';

function validateResult(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        const list = errors.array()
        return res.status(400).json({
            message: list[0]?.msg ?? 'Invalid input',
            errors: list
        })
    }

    next()
}


export const validateRegisterUser = [
    body('fullName')
        .trim()
        .isLength({ min: 3 }).withMessage('Full name must be at least 3 characters long'),

    body('email')
        .trim()
        .isEmail().withMessage('Enter a valid email address'),

    body('password')
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),

    validateResult,
]


export const validateLoginUser = [
    body('email')
        .trim()
        .isEmail().withMessage("Enter a valid email address"),

    body('password')
        .notEmpty().withMessage("Password is required"),

    validateResult,
]