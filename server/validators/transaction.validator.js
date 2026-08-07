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

export const transactionQuerySchema = Joi.object({

    search: Joi.string()
        .trim()
        .allow(""),

    type: Joi.string()
        .valid("Income", "Expense"),

    categoryId: Joi.number()
        .integer()
        .positive(),

    startDate: Joi.date()
        .iso(),

    endDate: Joi.date()
        .iso(),

    sortBy: Joi.string()
        .valid(
            "transactionDate",
            "amount",
            "title",
            "createdAt"
        ),

    order: Joi.string()
        .valid("asc", "desc"),

    page: Joi.number()
        .integer()
        .min(1),

    limit: Joi.number()
        .integer()
        .min(1)
        .max(100)

}).custom((value, helpers) => {

    if (
        value.startDate &&
        value.endDate &&
        new Date(value.startDate) > new Date(value.endDate)
    ) {
        return helpers.error("any.invalid");
    }

    return value;

}, "Date Range Validation")
.messages({

    "any.invalid":
        "startDate cannot be later than endDate."

});