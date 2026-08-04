import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { 
    categoryTypeSchema,
    createCategorySchema,
    updateCategorySchema,
    categoryIdSchema
} from "../validators/category.validator.js";
import validate from "../utils/validate.js";
import {
    getUserCategories,
    getUserCategoriesByType,
    createCategory,
    updateCategory,
    deleteCategory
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

export const addCategory = asyncHandler(async (req, res) => {

    validate(
        createCategorySchema,
        req.body
    );

    const category =
        await createCategory(
            req.user.id,
            req.body
        );

    return ApiResponse.success(
        res,
        category,
        "Category created successfully.",
        201
    );

});

export const editCategory = asyncHandler(async (req, res) => {

    validate(
        updateCategorySchema,
        req.body
    );

    const category =
        await updateCategory(
            req.params.id,
            req.user.id,
            req.body
        );

    return ApiResponse.success(
        res,
        category,
        "Category updated successfully."
    );

});

export const removeCategory = asyncHandler(async (req, res) => {

    validate(categoryIdSchema, req.params);

    await deleteCategory(
        req.params.id,
        req.user.id
    );

    return ApiResponse.success(
        res,
        null,
        "Category deleted successfully."
    );

});