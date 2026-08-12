import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createBudgetSchema
} from "../validators/budget.validator.js";

import {
    createBudget,
    getBudgets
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