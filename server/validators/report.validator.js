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

export const customDateRangeReportSchema = Joi.object({

    startDate: Joi.date()
        .iso()
        .required(),

    endDate: Joi.date()
        .iso()
        .required()

}).custom((value, helpers) => {

    if (new Date(value.startDate) > new Date(value.endDate)) {

        return helpers.error(
            "dateRange.invalid"
        );

    }

    return value;

}).messages({

    "dateRange.invalid":
        "startDate must be before or equal to endDate."

});