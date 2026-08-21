import Joi from "joi";

export const createGoalSchema = Joi.object({

    title: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    targetAmount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    savedAmount: Joi.number()
        .min(0)
        .precision(2)
        .default(0),

    targetDate: Joi.date()
        .iso()
        .required(),

    description: Joi.string()
        .trim()
        .max(255)
        .allow("", null)
        .optional()

});

export const goalIdSchema = Joi.object({

    id: Joi.number()
        .integer()
        .positive()
        .required()

});

export const updateGoalSchema = Joi.object({

    title: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    targetAmount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    savedAmount: Joi.number()
        .min(0)
        .precision(2)
        .required(),

    targetDate: Joi.date()
        .iso()
        .required(),

    description: Joi.string()
        .trim()
        .max(255)
        .allow("", null)
        .optional()

});

export const updateGoalProgressSchema = Joi.object({

    amount: Joi.number()
        .positive()
        .precision(2)
        .required()

});