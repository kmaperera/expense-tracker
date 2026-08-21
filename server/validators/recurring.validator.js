import Joi from "joi";

export const createRecurringTransactionSchema = Joi.object({

    categoryId: Joi.number()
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
        .max(255)
        .allow("", null)
        .optional(),

    frequency: Joi.string()
        .valid(
            "Daily",
            "Weekly",
            "Monthly",
            "Yearly"
        )
        .required(),

    startDate: Joi.date()
        .iso()
        .required(),

    nextRunDate: Joi.date()
        .iso()
        .min(Joi.ref("startDate"))
        .required(),

    endDate: Joi.date()
        .iso()
        .min(Joi.ref("startDate"))
        .allow(null)
        .optional(),

    isActive: Joi.boolean()
        .default(true)

});

export const recurringTransactionIdSchema = Joi.object({

    id: Joi.number()
        .integer()
        .positive()
        .required()

});

export const updateRecurringTransactionSchema = Joi.object({

    categoryId: Joi.number()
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
        .max(255)
        .allow("", null)
        .optional(),

    frequency: Joi.string()
        .valid(
            "Daily",
            "Weekly",
            "Monthly",
            "Yearly"
        )
        .required(),

    startDate: Joi.date()
        .iso()
        .required(),

    nextRunDate: Joi.date()
        .iso()
        .min(Joi.ref("startDate"))
        .required(),

    endDate: Joi.date()
        .iso()
        .min(Joi.ref("startDate"))
        .allow(null)
        .optional(),

    isActive: Joi.boolean()
        .required()

});