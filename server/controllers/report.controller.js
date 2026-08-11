import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../utils/validate.js";

import { 
    monthlyReportSchema,
    yearlyReportSchema 
} from "../validators/report.validator.js";

import {
    getMonthlyReportService,
    getYearlyReportService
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