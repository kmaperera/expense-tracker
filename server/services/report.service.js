import pool from "../config/db.js";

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

        }

    };

};