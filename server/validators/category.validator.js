import Joi from "joi";
import { CATEGORY_TYPES } from "../constants/categoryTypes.js";

export const categoryTypeSchema = Joi.object({
    type: Joi.string()
        .valid(...Object.values(CATEGORY_TYPES))
        .required()
});

export const createCategorySchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    type: Joi.string()
        .valid(...Object.values(CATEGORY_TYPES))
        .required()

});

export const updateCategorySchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    type: Joi.string()
        .valid(...Object.values(CATEGORY_TYPES))
        .required()

});

export const categoryIdSchema = Joi.object({
    id: Joi.number()
        .integer()
        .positive()
        .required()
});