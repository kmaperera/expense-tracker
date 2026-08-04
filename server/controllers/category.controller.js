import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { categoryTypeSchema } from "../validators/category.validator.js";
import validate from "../utils/validate.js";
import {
    getUserCategories,
    getUserCategoriesByType
} from "../services/category.service.js";

export const getCategories = asyncHandler(async (req, res) => {

    const categories =
        await getUserCategories(req.user.id);

    return ApiResponse.success(
        res,
        categories,
        "Categories retrieved successfully."
    );

});

export const getCategoriesByType = asyncHandler(async (req, res) => {

    validate(categoryTypeSchema, req.params);

    const categories =
        await getUserCategoriesByType(
            req.user.id,
            req.params.type
        );

    return ApiResponse.success(
        res,
        categories,
        `${req.params.type} categories retrieved successfully.`
    );

});