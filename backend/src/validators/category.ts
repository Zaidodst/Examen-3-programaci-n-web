import { body } from "express-validator";

export const createCategoryValidator = [
    body('name')
        .isString().withMessage('name must be a string').bail()
        .trim()
        .notEmpty().withMessage('name is required')
        .isLength({ max: 255 }).withMessage('name must be at most 255 characters'),
    body('description')
        .isString().withMessage('description must be a string').bail()
        .trim()
        .notEmpty().withMessage('description is required')
        .isLength({ min: 1 }).withMessage('The description must contain at least one character.'),
]