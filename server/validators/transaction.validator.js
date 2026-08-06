import Joi from "joi";

export const createTransactionSchema = Joi.object({

    category_id: Joi.number()
        .integer()
        .positive()
        .required(),

    title: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    amount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    description: Joi.string()
        .trim()
        .allow("")
        .max(500)
        .optional(),

    transaction_date: Joi.date()
        .required()

});

export const transactionIdSchema = Joi.object({

    id: Joi.number()
        .integer()
        .positive()
        .required()

});