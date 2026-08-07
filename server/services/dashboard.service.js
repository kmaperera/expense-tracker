import pool from "../config/db.js";
import { mapTransaction } from "../utils/transaction.mapper.js";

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
        SELECT
            t.id,
            t.user_id,
            t.title,
            t.amount,
            t.description,
            t.transaction_date,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            t.created_at,
            t.updated_at

        FROM transactions t

        INNER JOIN categories c
            ON c.id = t.category_id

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

// We'll implement this in Phase 5.3

/* ==========================================================================
   Monthly Overview
   ========================================================================== */

// We'll implement this in Phase 5.4