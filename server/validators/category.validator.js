import Joi from "joi";
import { CATEGORY_TYPES } from "../constants/categoryTypes.js";

export const categoryTypeSchema = Joi.object({
    type: Joi.string()
        .valid(...Object.values(CATEGORY_TYPES))
        .required()
});