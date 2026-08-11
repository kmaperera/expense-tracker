import Joi from "joi";

export const monthlyReportSchema = Joi.object({

    year: Joi.number()
        .integer()
        .min(2000)
        .max(2100)
        .required(),

    month: Joi.number()
        .integer()
        .min(1)
        .max(12)
        .required()

});

export const yearlyReportSchema = Joi.object({

    year: Joi.number()
        .integer()
        .min(2000)
        .max(2100)
        .required()

});