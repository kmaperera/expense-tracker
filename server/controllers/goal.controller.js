import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import {
    createGoalSchema
} from "../validators/goal.validator.js";

import {
    createGoal,
    getGoals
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