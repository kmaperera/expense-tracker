import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createRecurringTransactionSchema,
    recurringTransactionIdSchema,
    updateRecurringTransactionSchema
} from "../validators/recurring.validator.js";

import {
    createRecurringTransaction,
    getRecurringTransactions,
    getRecurringTransactionById,
    updateRecurringTransaction,
    deleteRecurringTransaction,
    generateDueTransactions,
    getRecurringTransactionsSummary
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

export const getAllRecurringTransactions = asyncHandler(
    async (req, res) => {

        const recurringTransactions =
            await getRecurringTransactions(
                req.user.id
            );

        return ApiResponse.success(
            res,
            recurringTransactions,
            "Recurring transactions retrieved successfully."
        );

    }
);

export const getRecurringTransaction = asyncHandler(
    async (req, res) => {

        validate(
            recurringTransactionIdSchema,
            req.params
        );

        const recurringTransaction =
            await getRecurringTransactionById(
                req.params.id,
                req.user.id
            );

        return ApiResponse.success(
            res,
            recurringTransaction,
            "Recurring transaction retrieved successfully."
        );

    }
);

export const editRecurringTransaction = asyncHandler(
    async (req, res) => {

        validate(
            recurringTransactionIdSchema,
            req.params
        );

        validate(
            updateRecurringTransactionSchema,
            req.body
        );

        const recurringTransaction =
            await updateRecurringTransaction(
                req.params.id,
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            recurringTransaction,
            "Recurring transaction updated successfully."
        );

    }
);

export const removeRecurringTransaction = asyncHandler(
    async (req, res) => {

        validate(
            recurringTransactionIdSchema,
            req.params
        );

        await deleteRecurringTransaction(
            req.params.id,
            req.user.id
        );

        return ApiResponse.success(
            res,
            null,
            "Recurring transaction deleted successfully."
        );

    }
);

export const generateDue = asyncHandler(
    async (req, res) => {

        const result =
            await generateDueTransactions(
                req.user.id
            );

        return ApiResponse.success(
            res,
            result,
            "Due recurring transactions generated successfully."
        );

    }
);

export const getRecurringSummary = asyncHandler(
    async (req, res) => {

        const summary =
            await getRecurringTransactionsSummary(
                req.user.id
            );

        return ApiResponse.success(
            res,
            summary,
            "Recurring transactions summary retrieved successfully."
        );

    }
);