import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createGoalSchema,
    goalIdSchema,
    updateGoalSchema,
    updateGoalProgressSchema
} from "../validators/goal.validator.js";

import {
    createGoal,
    getGoals,
    getGoalById,
    updateGoal,
    deleteGoal,
    updateGoalProgress,
    getGoalsSummary
} from "../services/goal.service.js";


export const addGoal = asyncHandler(
    async (req, res) => {

        validate(
            createGoalSchema,
            req.body
        );

        const goal =
            await createGoal(
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            goal,
            "Financial goal created successfully.",
            201
        );

    }
);

export const getAllGoals = asyncHandler(
    async (req, res) => {

        const goals =
            await getGoals(
                req.user.id
            );

        return ApiResponse.success(
            res,
            goals,
            "Financial goals retrieved successfully."
        );

    }
);

export const getGoal = asyncHandler(
    async (req, res) => {

        validate(
            goalIdSchema,
            req.params
        );

        const goal =
            await getGoalById(
                req.params.id,
                req.user.id
            );

        return ApiResponse.success(
            res,
            goal,
            "Financial goal retrieved successfully."
        );

    }
);

export const editGoal = asyncHandler(
    async (req, res) => {

        validate(
            goalIdSchema,
            req.params
        );

        validate(
            updateGoalSchema,
            req.body
        );

        const goal =
            await updateGoal(
                req.params.id,
                req.user.id,
                req.body
            );

        return ApiResponse.success(
            res,
            goal,
            "Financial goal updated successfully."
        );

    }
);

export const removeGoal = asyncHandler(
    async (req, res) => {

        validate(
            goalIdSchema,
            req.params
        );

        await deleteGoal(
            req.params.id,
            req.user.id
        );

        return ApiResponse.success(
            res,
            null,
            "Financial goal deleted successfully."
        );

    }
);

export const updateProgress = asyncHandler(
    async (req, res) => {

        validate(
            goalIdSchema,
            req.params
        );

        validate(
            updateGoalProgressSchema,
            req.body
        );

        const goal =
            await updateGoalProgress(
                req.params.id,
                req.user.id,
                req.body.amount
            );

        return ApiResponse.success(
            res,
            goal,
            "Financial goal progress updated successfully."
        );

    }
);

export const getGoalSummary = asyncHandler(
    async (req, res) => {

        const summary =
            await getGoalsSummary(
                req.user.id
            );

        return ApiResponse.success(
            res,
            summary,
            "Financial goals summary retrieved successfully."
        );

    }
);