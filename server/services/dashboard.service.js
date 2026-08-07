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

            COUNT(t.id) AS totalTransactions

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
        totalTransactions: Number(summary.totalTransactions)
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

// We'll implement this in Phase 5.4