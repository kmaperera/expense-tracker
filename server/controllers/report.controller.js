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
    getCustomDateRangeReportService,
    exportTransactionsCSVService,
    exportTransactionsPDFService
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

export const exportTransactionsCSV = asyncHandler(async (req, res) => {

    const csv =
        await exportTransactionsCSVService(
            req.user.id,
            req.query
        );

    const filename =
        `transactions-${new Date().toISOString().split("T")[0]}.csv`;

    res.setHeader(
        "Content-Type",
        "text/csv; charset=utf-8"
    );

    res.setHeader(
        "Content-Disposition",
        `attachment; filename="${filename}"`
    );

    return res.send(csv);

});

export const exportTransactionsPDF = asyncHandler(async (req, res) => {

    const pdf =
        await exportTransactionsPDFService(
            req.user.id,
            req.query
        );

    const filename =
        `transactions-${new Date().toISOString().split("T")[0]}.pdf`;

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        `attachment; filename="${filename}"`
    );

    pdf.pipe(res);

});