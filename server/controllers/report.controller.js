import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import { 
    monthlyReportSchema,
    yearlyReportSchema,
    customDateRangeReportSchema 
} from "../validators/report.validator.js";

import {
    getMonthlyReportService,
    getYearlyReportService,
    getCustomDateRangeReportService
} from "../services/report.service.js";

export const getMonthlyReport = asyncHandler(async (req, res) => {

    validate(
        monthlyReportSchema,
        req.query
    );

    const report =
        await getMonthlyReportService(
            req.user.id,
            Number(req.query.year),
            Number(req.query.month)
        );

    return ApiResponse.success(
        res,
        report,
        "Monthly report generated successfully."
    );

});

export const getYearlyReport = asyncHandler(async (req, res) => {

    validate(
        yearlyReportSchema,
        req.query
    );

    const report =
        await getYearlyReportService(
            req.user.id,
            Number(req.query.year)
        );

    return ApiResponse.success(
        res,
        report,
        "Yearly report generated successfully."
    );

});

export const getCustomDateRangeReport = asyncHandler(async (req, res) => {

    validate(
        customDateRangeReportSchema,
        req.query
    );

    const report =
        await getCustomDateRangeReportService(
            req.user.id,
            req.query.startDate,
            req.query.endDate
        );

    return ApiResponse.success(
        res,
        report,
        "Custom date range report generated successfully."
    );

});