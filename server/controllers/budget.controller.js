import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createBudgetSchema,
    budgetIdSchema
} from "../validators/budget.validator.js";

import {
    createBudget,
    getBudgets,
    getBudgetById,
    updateBudget,
    deleteBudget,
    getBudgetSummary,
    getBudgetVsActual,
    getSpendingAlerts
} from "../services/budget.service.js";


export const addBudget = asyncHandler(
    async (req, res) => {

        validate(
            createBudgetSchema,
            req.body
        );

        const budget =
            await createBudget(
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            budget,
            "Budget created successfully.",
            201
        );

    }
);

export const getAllBudgets = asyncHandler(
    async (req, res) => {

        const budgets =
            await getBudgets(
                req.user.id
            );

        return ApiResponse.success(
            res,
            budgets,
            "Budgets retrieved successfully."
        );

    }
);

export const getBudget = asyncHandler(
    async (req, res) => {

        validate(
            budgetIdSchema,
            req.params
        );

        const budget =
            await getBudgetById(
                req.params.id,
                req.user.id
            );

        return ApiResponse.success(
            res,
            budget,
            "Budget retrieved successfully."
        );

    }
);

export const editBudget = asyncHandler(
    async (req, res) => {

        validate(
            budgetIdSchema,
            req.params
        );

        validate(
            createBudgetSchema,
            req.body
        );

        const budget =
            await updateBudget(
                req.params.id,
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            budget,
            "Budget updated successfully."
        );

    }
);

export const removeBudget = asyncHandler(
    async (req, res) => {

        validate(
            budgetIdSchema,
            req.params
        );

        await deleteBudget(
            req.params.id,
            req.user.id
        );

        return ApiResponse.success(
            res,
            null,
            "Budget deleted successfully."
        );

    }
);

export const getSummary = asyncHandler(
    async (req, res) => {

        const summary =
            await getBudgetSummary(
                req.user.id
            );

        return ApiResponse.success(
            res,
            summary,
            "Budget summary retrieved successfully."
        );

    }
);

export const getVsActual = asyncHandler(
    async (req, res) => {

        const data =
            await getBudgetVsActual(
                req.user.id
            );

        return ApiResponse.success(
            res,
            data,
            "Budget vs actual spending retrieved successfully."
        );

    }
);

export const getAlerts = asyncHandler(
    async (req, res) => {

        const alerts =
            await getSpendingAlerts(
                req.user.id
            );

        return ApiResponse.success(
            res,
            alerts,
            "Spending alerts retrieved successfully."
        );

    }
);