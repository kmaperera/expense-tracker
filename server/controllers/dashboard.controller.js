import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import { getDashboardSummary } from "../services/dashboard.service.js";

export const getSummary = asyncHandler(async (req, res) => {

    const summary = await getDashboardSummary(req.user.id);

    return ApiResponse.success(
        res,
        summary,
        "Dashboard summary retrieved successfully."
    );

});