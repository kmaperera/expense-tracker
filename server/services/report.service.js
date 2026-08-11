import pool from "../config/db.js";
import { mapTransaction } from "../utils/transaction.mapper.js";
import { TRANSACTION_SELECT } from "../constants/transaction.select.js";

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

        }

    };

};