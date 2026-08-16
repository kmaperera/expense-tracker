import Joi from "joi";

export const createBudgetSchema = Joi.object({

    categoryId: Joi.number()
        .integer()
        .positive()
        .required(),

    amount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    startDate: Joi.date()
        .iso()
        .required(),

    endDate: Joi.date()
        .iso()
        .min(Joi.ref("startDate"))
        .required()

});

export const budgetIdSchema = Joi.object({

    id: Joi.number()
        .integer()
        .positive()
        .required()

});