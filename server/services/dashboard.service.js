import pool from "../config/db.js";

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

// We'll implement this in Phase 5.2

/* ==========================================================================
   Expense by Category
   ========================================================================== */

// We'll implement this in Phase 5.3

/* ==========================================================================
   Monthly Overview
   ========================================================================== */

// We'll implement this in Phase 5.4