import pool from "../config/db.js";
import { mapTransaction } from "../utils/transaction.mapper.js";
import { TRANSACTION_SELECT } from "../constants/transaction.select.js";

/* ==========================================================================
   Dashboard Summary
   ========================================================================== */

export const getDashboardSummary = async (userId) => {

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

            COUNT(*) AS totalTransactions,

            SUM(
                CASE
                    WHEN c.type = 'Income'
                    THEN 1
                    ELSE 0
                END
            ) AS incomeTransactionCount,

            SUM(
                CASE
                    WHEN c.type = 'Expense'
                    THEN 1
                    ELSE 0
                END
            ) AS expenseTransactionCount,

            AVG(
                CASE
                    WHEN c.type = 'Income'
                    THEN t.amount
                END
            ) AS averageIncome,

            AVG(
                CASE
                    WHEN c.type = 'Expense'
                    THEN t.amount
                END
            ) AS averageExpense

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE t.user_id = ?
        `,
        [userId]
    );

    const summary = rows[0];

    return {

        totalIncome: Number(summary.totalIncome),

        totalExpense: Number(summary.totalExpense),

        currentBalance:
            Number(summary.totalIncome) -
            Number(summary.totalExpense),

        totalTransactions:
            Number(summary.totalTransactions),

        incomeTransactionCount:
            Number(summary.incomeTransactionCount),

        expenseTransactionCount:
            Number(summary.expenseTransactionCount),

        averageIncome:
            Number(summary.averageIncome || 0),

        averageExpense:
            Number(summary.averageExpense || 0)

    };

};

/* ==========================================================================
   Recent Transactions
   ========================================================================== */

export const getRecentTransactions = async (userId) => {

    const [rows] = await pool.query(
        `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?

        ORDER BY
            t.transaction_date DESC,
            t.created_at DESC

        LIMIT 5
        `,
        [userId]
    );

    return rows.map(mapTransaction);

};

/* ==========================================================================
   Expense by Category
   ========================================================================== */

export const getExpenseByCategory = async (userId) => {

    const [rows] = await pool.query(
        `
        SELECT
            c.id AS categoryId,
            c.name AS categoryName,
            SUM(t.amount) AS totalAmount

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE
            t.user_id = ?
            AND c.type = 'Expense'

        GROUP BY
            c.id,
            c.name

        ORDER BY
            totalAmount DESC
        `,
        [userId]
    );

    return rows.map(row => ({
        categoryId: row.categoryId,
        categoryName: row.categoryName,
        totalAmount: Number(row.totalAmount)
    }));

};

/* ==========================================================================
   Monthly Overview
   ========================================================================== */

export const getMonthlyOverview = async (userId) => {

    const [rows] = await pool.query(
        `
        SELECT

            YEAR(t.transaction_date) AS year,
            MONTH(t.transaction_date) AS month,

            SUM(
                CASE
                    WHEN c.type = 'Income'
                    THEN t.amount
                    ELSE 0
                END
            ) AS income,

            SUM(
                CASE
                    WHEN c.type = 'Expense'
                    THEN t.amount
                    ELSE 0
                END
            ) AS expense

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

        WHERE
            t.user_id = ?
            AND t.transaction_date >= DATE_SUB(CURDATE(), INTERVAL 11 MONTH)

        GROUP BY
            YEAR(t.transaction_date),
            MONTH(t.transaction_date)

        ORDER BY
            YEAR(t.transaction_date),
            MONTH(t.transaction_date)
        `,
        [userId]
    );

    const monthNames = [
        "Jan","Feb","Mar","Apr","May","Jun",
        "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    const overview = [];

    const today = new Date();

    for (let i = 11; i >= 0; i--) {

        const date = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        );

        overview.push({
            year: date.getFullYear(),
            month: date.getMonth() + 1,
            label:
                `${monthNames[date.getMonth()]} ${date.getFullYear()}`,
            income: 0,
            expense: 0
        });

    }

        rows.forEach(row => {

        const item = overview.find(month =>

            month.year === row.year &&
            month.month === row.month

        );

        if (item) {

            item.income = Number(row.income || 0);

            item.expense = Number(row.expense || 0);

        }

    });

        return overview.map(item => ({
        month: item.label,
        income: item.income,
        expense: item.expense
    }));

};