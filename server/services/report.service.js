import pool from "../config/db.js";
import { mapTransaction } from "../utils/transaction.mapper.js";
import { TRANSACTION_SELECT } from "../constants/transaction.select.js";
import { Parser } from "json2csv";
import PDFDocument from "pdfkit";

export const getMonthlyReportService = async (
    userId,
    year,
    month
) => {

    const [rows] = await pool.query(
        `
        SELECT

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Income'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalIncome,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Expense'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalExpense,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
            AND YEAR(t.transaction_date) = ?
            AND MONTH(t.transaction_date) = ?
        `,
        [userId, year, month]
    );

    const summary = rows[0];

    const [transactionRows] = await pool.query(
        `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?
        AND YEAR(t.transaction_date) = ?
        AND MONTH(t.transaction_date) = ?

        ORDER BY
            t.transaction_date DESC,
            t.created_at DESC
        `,
        [userId, year, month]
    );

    const transactions =
        transactionRows.map(mapTransaction);

    const [categoryRows] = await pool.query(
        `
        SELECT

            c.id AS categoryId,

            c.name AS categoryName,

            c.type,

            SUM(t.amount) AS totalAmount,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE
            t.user_id = ?
            AND YEAR(t.transaction_date) = ?
            AND MONTH(t.transaction_date) = ?

        GROUP BY
            c.id,
            c.name,
            c.type

        ORDER BY
            totalAmount DESC
        `,
        [userId, year, month]
    );    

    const categoryBreakdown = categoryRows.map(category => ({
        categoryId: category.categoryId,
        categoryName: category.categoryName,
        type: category.type,
        totalAmount: Number(category.totalAmount),
        transactionCount: Number(category.transactionCount)
    }));

    return {

        period: {
            year,
            month
        },

        summary: {

            totalIncome: Number(summary.totalIncome),

            totalExpense: Number(summary.totalExpense),

            balance:
                Number(summary.totalIncome) -
                Number(summary.totalExpense),

            transactionCount:
                Number(summary.transactionCount)

        },

        transactions,

        categoryBreakdown

    };

};

export const getYearlyReportService = async (
    userId,
    year
) => {

    const [rows] = await pool.query(
        `
        SELECT

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Income'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalIncome,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Expense'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalExpense,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
            AND YEAR(t.transaction_date) = ?
        `,
        [userId, year]
    );

    const summary = rows[0];

    const [monthlyRows] = await pool.query(
        `
        SELECT

            MONTH(t.transaction_date) AS month,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Income'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS income,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Expense'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS expense

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
            AND YEAR(t.transaction_date) = ?

        GROUP BY MONTH(t.transaction_date)

        ORDER BY MONTH(t.transaction_date)
        `,
        [userId, year]
    );

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    const monthlyBreakdown = [];

    for (let month = 1; month <= 12; month++) {

        const row = monthlyRows.find(
            item => Number(item.month) === month
        );

        const income = row
            ? Number(row.income)
            : 0;

        const expense = row
            ? Number(row.expense)
            : 0;

        monthlyBreakdown.push({

            month,

            monthName:
                monthNames[month - 1],

            income,

            expense,

            balance:
                income - expense

        });

    }

    const [categoryRows] = await pool.query(
        `
        SELECT

            c.id AS categoryId,

            c.name AS categoryName,

            c.type,

            SUM(t.amount) AS totalAmount,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE
            t.user_id = ?
            AND YEAR(t.transaction_date) = ?

        GROUP BY
            c.id,
            c.name,
            c.type

        ORDER BY
            totalAmount DESC
        `,
        [userId, year]
    );

    const categoryBreakdown = categoryRows.map(category => ({

        categoryId:
            category.categoryId,

        categoryName:
            category.categoryName,

        type:
            category.type,

        totalAmount:
            Number(category.totalAmount),

        transactionCount:
            Number(category.transactionCount)

    }));

    return {

        period: {
            year
        },

        summary: {

            totalIncome:
                Number(summary.totalIncome),

            totalExpense:
                Number(summary.totalExpense),

            balance:
                Number(summary.totalIncome) -
                Number(summary.totalExpense),

            transactionCount:
                Number(summary.transactionCount)

        },

        monthlyBreakdown,

        categoryBreakdown

    };

};

export const getCustomDateRangeReportService = async (
    userId,
    startDate,
    endDate
) => {

    const [rows] = await pool.query(
        `
        SELECT

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Income'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalIncome,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Expense'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS totalExpense,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
            AND t.transaction_date >= ?
            AND t.transaction_date <= ?
        `,
        [userId, startDate, endDate]
    );

    const summary = rows[0];

    const [transactionRows] = await pool.query(
        `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?
            AND t.transaction_date >= ?
            AND t.transaction_date <= ?

        ORDER BY
            t.transaction_date DESC,
            t.created_at DESC
        `,
        [userId, startDate, endDate]
    );

    const transactions =
        transactionRows.map(mapTransaction);

    const [categoryRows] = await pool.query(
        `
        SELECT

            c.id AS categoryId,

            c.name AS categoryName,

            c.type,

            SUM(t.amount) AS totalAmount,

            COUNT(*) AS transactionCount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
            AND t.transaction_date >= ?
            AND t.transaction_date <= ?

        GROUP BY
            c.id,
            c.name,
            c.type

        ORDER BY
            totalAmount DESC
        `,
        [userId, startDate, endDate]
    );

    const categoryBreakdown =
        categoryRows.map(category => ({

            categoryId:
                category.categoryId,

            categoryName:
                category.categoryName,

            type:
                category.type,

            totalAmount:
                Number(category.totalAmount),

            transactionCount:
                Number(category.transactionCount)

        }));

    return {

        period: {
            startDate,
            endDate
        },

        summary: {

            totalIncome:
                Number(summary.totalIncome),

            totalExpense:
                Number(summary.totalExpense),

            balance:
                Number(summary.totalIncome) -
                Number(summary.totalExpense),

            transactionCount:
                Number(summary.transactionCount)

        },

        transactions,

        categoryBreakdown

    };

};

const getTransactionsForExport = async (
    userId,
    options = {}
) => {

    const {
        search = "",
        type,
        categoryId,
        startDate,
        endDate,
        sortBy = "transactionDate",
        order = "desc"
    } = options;

    if (
        type &&
        !["Income", "Expense"].includes(type)
    ) {
        throw new Error(
            "Type must be either Income or Expense."
        );
    }

    if (
        startDate &&
        endDate &&
        new Date(startDate) > new Date(endDate)
    ) {
        throw new Error(
            "Start date cannot be later than end date."
        );
    }

    const sortFields = {

        transactionDate:
            "t.transaction_date",

        amount:
            "t.amount",

        title:
            "t.title",

        createdAt:
            "t.created_at"

    };

    const sortColumn =
        sortFields[sortBy] ||
        sortFields.transactionDate;

    const sortOrder =
        order.toLowerCase() === "asc"
            ? "ASC"
            : "DESC";

    let query = `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?
    `;

    const values = [userId];

    // Search
    if (search.trim()) {

        query += `
            AND (
                t.title LIKE ?
                OR t.description LIKE ?
            )
        `;

        const keyword =
            `%${search.trim()}%`;

        values.push(
            keyword,
            keyword
        );

    }

    // Type
    if (type) {

        query += `
            AND c.type = ?
        `;

        values.push(type);

    }

    // Category
    if (categoryId) {

        query += `
            AND c.id = ?
        `;

        values.push(categoryId);

    }

    // Start date
    if (startDate) {

        query += `
            AND t.transaction_date >= ?
        `;

        values.push(startDate);

    }

    // End date
    if (endDate) {

        query += `
            AND t.transaction_date <= ?
        `;

        values.push(endDate);

    }

    query += `
        ORDER BY
            ${sortColumn} ${sortOrder},
            t.created_at DESC
    `;

    const [rows] = await pool.query(
        query,
        values
    );

    return rows.map(mapTransaction);

};

export const exportTransactionsCSVService = async (
    userId,
    options = {}
) => {

    const transactions =
        await getTransactionsForExport(
            userId,
            options
        );

    if (transactions.length === 0) {

        return "No transactions found for the selected filters.\n";

    }

    const csvFields = [
        "id",
        "title",
        "type",
        "amount",
        "description",
        "categoryName",
        "transactionDate",
        "createdAt"
    ];

    const csvData = transactions.map(transaction => ({

        id:
            transaction.id,

        title:
            transaction.title,

        type:
            transaction.category?.type || "",

        amount:
            transaction.amount,

        description:
            transaction.description,

        categoryName:
            transaction.category?.name || "",

        transactionDate:
            transaction.transactionDate,

        createdAt:
            transaction.createdAt

    }));

    const parser = new Parser({
        fields: csvFields
    });

    return parser.parse(csvData);

};

export const exportTransactionsPDFService = async (
    userId,
    options = {}
) => {

    const {
        startDate,
        endDate
    } = options;

    const transactions =
        await getTransactionsForExport(
            userId,
            options
        );
    
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        const amount =
            Number(transaction.amount || 0);

        const type =
            transaction.category?.type;

        if (type === "Income") {

            totalIncome += amount;

        } else if (type === "Expense") {

            totalExpense += amount;

        }

    });

    const balance =
        totalIncome - totalExpense;

    const doc = new PDFDocument({
        size: "A4",
        margin: 40,
        info: {
            Title: "Transaction Report",
            Author: "Expense Tracker",
            Subject: "Transaction Report",
            Creator: "Expense Tracker API"
        }
    });

    // ─────────────────────────────────────────────
    // Title
    // ─────────────────────────────────────────────

    doc
        .fontSize(20)
        .font("Helvetica-Bold")
        .text("Transaction Report", {
            align: "center"
        });

    doc.moveDown(0.5);

    doc
        .fontSize(10)
        .font("Helvetica")
        .text(
            `Generated: ${new Date().toLocaleDateString()}`,
            {
                align: "center"
            }
        );

    doc.moveDown();

    // ─────────────────────────────────────────────
    // Report period
    // ─────────────────────────────────────────────

    let periodText = "All Transactions";

    if (startDate && endDate) {

        periodText =
            `Period: ${startDate} to ${endDate}`;

    } else if (startDate) {

        periodText =
            `From: ${startDate}`;

    } else if (endDate) {

        periodText =
            `Up to: ${endDate}`;

    }

    doc
    .fontSize(11)
    .font("Helvetica-Bold")
    .text(periodText);

    doc.moveDown(0.5);

    // ─────────────────────────────────────────────
    // Summary
    // ─────────────────────────────────────────────

    doc
        .fontSize(13)
        .font("Helvetica-Bold")
        .text("Summary");

    doc.moveDown(0.3);

    doc
        .fontSize(10)
        .font("Helvetica")
        .text(
            `Total Income: Rs. ${totalIncome.toFixed(2)}`
        );

    doc.text(
        `Total Expense: Rs. ${totalExpense.toFixed(2)}`
    );

    doc.text(
        `Balance: Rs. ${balance.toFixed(2)}`
    );

    doc.text(
        `Total Transactions: ${transactions.length}`
    );

    doc.moveDown();

    // ─────────────────────────────────────────────
    // Category Breakdown
    // ─────────────────────────────────────────────

        const categoryTotals = {};

    transactions.forEach(transaction => {

        const categoryName =
            transaction.category?.name ||
            "Uncategorized";

        const amount =
            Number(transaction.amount || 0);

        const type =
            transaction.category?.type;

        // Only expenses for category breakdown
        if (type === "Expense") {

            if (!categoryTotals[categoryName]) {

                categoryTotals[categoryName] = 0;

            }

            categoryTotals[categoryName] += amount;

        }

    });

    const categoryBreakdown =
    Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1]);

    doc
        .fontSize(13)
        .font("Helvetica-Bold")
        .text("Expense by Category");

    doc.moveDown(0.3);

    if (categoryBreakdown.length === 0) {

        doc
            .fontSize(10)
            .font("Helvetica")
            .text("No expense categories found.");

    } else {

        categoryBreakdown.forEach(
            ([category, amount]) => {

                doc
                    .fontSize(10)
                    .font("Helvetica")
                    .text(
                        `${category}: Rs. ${amount.toFixed(2)}`
                    );

        }
    );

}

doc.moveDown();

    // ─────────────────────────────────────────────
    // Table settings
    // ─────────────────────────────────────────────

    const tableTop = doc.y;

    const columns = {

        date: 40,

        title: 125,

        type: 250,

        amount: 325,

        category: 415

    };

    // ─────────────────────────────────────────────
    // Table header
    // ─────────────────────────────────────────────

    doc
        .font("Helvetica-Bold")
        .fontSize(9);

    doc.text(
        "Date",
        columns.date,
        tableTop
    );

    doc.text(
        "Title",
        columns.title,
        tableTop
    );

    doc.text(
        "Type",
        columns.type,
        tableTop
    );

    doc.text(
        "Amount",
        columns.amount,
        tableTop
    );

    doc.text(
        "Category",
        columns.category,
        tableTop
    );

    doc.moveTo(
        40,
        tableTop + 15
    )
    .lineTo(
        555,
        tableTop + 15
    )
    .stroke();

    let currentY =
        tableTop + 22;

    // ─────────────────────────────────────────────
    // Transactions
    // ─────────────────────────────────────────────

    doc
        .font("Helvetica")
        .fontSize(8);

    transactions.forEach(transaction => {

        // Create a new page if necessary
        if (currentY > 750) {

            doc.addPage();

            currentY = 40;

            // Header on new page
            doc
                .font("Helvetica-Bold")
                .fontSize(9);

            doc.text(
                "Date",
                columns.date,
                currentY
            );

            doc.text(
                "Title",
                columns.title,
                currentY
            );

            doc.text(
                "Type",
                columns.type,
                currentY
            );

            doc.text(
                "Amount",
                columns.amount,
                currentY
            );

            doc.text(
                "Category",
                columns.category,
                currentY
            );

            doc.moveTo(
                40,
                currentY + 15
            )
            .lineTo(
                555,
                currentY + 15
            )
            .stroke();

            currentY += 22;

            doc
                .font("Helvetica")
                .fontSize(8);

        }

        const date =
            transaction.transactionDate
                ? new Date(
                    transaction.transactionDate
                ).toLocaleDateString()
                : "";

        const title =
            transaction.title || "";

        const type =
            transaction.category?.type || "";

        const amount =
            `Rs. ${Number(
                transaction.amount || 0
            ).toFixed(2)}`;

        const category =
            transaction.category?.name || "";

        doc.text(
            date,
            columns.date,
            currentY,
            {
                width: 75
            }
        );

        doc.text(
            title,
            columns.title,
            currentY,
            {
                width: 115
            }
        );

        doc.text(
            type,
            columns.type,
            currentY,
            {
                width: 70
            }
        );

        doc.text(
            amount,
            columns.amount,
            currentY,
            {
                width: 85
            }
        );

        doc.text(
            category,
            columns.category,
            currentY,
            {
                width: 110
            }
        );

        currentY += 18;

    });

    // ─────────────────────────────────────────────
    // No transactions
    // ─────────────────────────────────────────────

    if (transactions.length === 0) {

        doc
            .fontSize(10)
            .font("Helvetica")
            .text(
                "No transactions found for the selected filters.",
                40,
                currentY + 10
            );

    }

    // ─────────────────────────────────────────────
    // Finish PDF
    // ─────────────────────────────────────────────

    doc.end();

    return doc;

};