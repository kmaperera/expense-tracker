import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import { 
    getDashboardSummary,
    getRecentTransactions,
    getExpenseByCategory,
    getMonthlyOverview
} from "../services/dashboard.service.js";

export const getSummary = asyncHandler(async (req, res) => {

    const summary = await getDashboardSummary(req.user.id);

    return ApiResponse.success(
        res,
        summary,
        "Dashboard summary retrieved successfully."
    );

});

export const getRecent = asyncHandler(async (req, res) => {

    const transactions =
        await getRecentTransactions(req.user.id);

    return ApiResponse.success(
        res,
        transactions,
        "Recent transactions retrieved successfully."
    );

});

export const getExpenseCategories = asyncHandler(async (req, res) => {

    const data = await getExpenseByCategory(req.user.id);

    return ApiResponse.success(
        res,
        data,
        "Expense by category retrieved successfully."
    );

});

export const getMonthly = asyncHandler(async (req, res) => {

    const data =
        await getMonthlyOverview(req.user.id);

    return ApiResponse.success(
        res,
        data,
        "Monthly overview retrieved successfully."
    );

});