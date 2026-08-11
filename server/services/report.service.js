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

    const transactions =
        await getTransactionsForExport(
            userId,
            options
        );

    const doc = new PDFDocument();

    doc.fontSize(20)
        .text("Transaction Report");

    doc.moveDown();

    doc.fontSize(12)
        .text(
            `Transactions: ${transactions.length}`
        );

    doc.moveDown();

    transactions.forEach(transaction => {

        doc.fontSize(10)
            .text(
                `${transaction.transactionDate} | ` +
                `${transaction.title} | ` +
                `${transaction.category?.type || ""} | ` +
                `Rs. ${transaction.amount} | ` +
                `${transaction.category?.name || ""}`
            );

        doc.moveDown(0.5);

    });

    doc.end();

    return doc;

};