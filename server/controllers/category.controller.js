import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
    getUserCategories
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

// export const getCategoryType = asyncHandler(async (req, res) => {

//     const categories =
//         await getCategoriesByType(req.params.type);

//     return ApiResponse.success(
//         res,
//         categories,
//         "Categories retrieved successfully."
//     );

// });