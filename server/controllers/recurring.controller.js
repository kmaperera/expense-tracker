import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createRecurringTransactionSchema
} from "../validators/recurring.validator.js";

import {
    createRecurringTransaction
} from "../services/recurring.service.js";


export const addRecurringTransaction = asyncHandler(
    async (req, res) => {

        validate(
            createRecurringTransactionSchema,
            req.body
        );

        const recurringTransaction =
            await createRecurringTransaction(
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            recurringTransaction,
            "Recurring transaction created successfully.",
            201
        );

    }
);