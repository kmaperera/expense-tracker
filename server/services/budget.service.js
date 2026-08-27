import pool from "../config/db.js";

export const createBudget = async (
    userId,
    budgetData
) => {

    const {
        categoryId,
        amount,
        startDate,
        endDate
    } = budgetData;

    // Check category
    const [categories] = await pool.query(
        `
        SELECT
            id,
            name,
            type
        FROM categories
        WHERE id = ?
        `,
        [categoryId]
    );

    if (categories.length === 0) {

        const error = new Error(
            "Category not found."
        );

        error.statusCode = 404;

        throw error;
    }

    const category = categories[0];

    // Budget only allowed for Expense categories
    if (category.type !== "Expense") {

        const error = new Error(
            "Budgets can only be created for expense categories."
        );

        error.statusCode = 400;

        throw error;
    }

    // Check overlapping budget
    const [existingBudgets] = await pool.query(
        `
        SELECT id
        FROM budgets
        WHERE user_id = ?
        AND category_id = ?
        AND start_date <= ?
        AND end_date >= ?
        `,
        [
            userId,
            categoryId,
            endDate,
            startDate
        ]
    );

    if (existingBudgets.length > 0) {

        const error = new Error(
            "A budget already exists for this category during the selected period."
        );

        error.statusCode = 409;

        throw error;
    }

    // Create budget
    const [result] = await pool.query(
        `
        INSERT INTO budgets (
            user_id,
            category_id,
            amount,
            start_date,
            end_date
        )
        VALUES (?, ?, ?, ?, ?)
        `,
        [
            userId,
            categoryId,
            amount,
            startDate,
            endDate
        ]
    );

    // Get created budget
    const [rows] = await pool.query(
        `
        SELECT
            b.id,
            b.amount,
            b.start_date,
            b.end_date,
            b.created_at,
            b.updated_at,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        WHERE b.id = ?
        AND b.user_id = ?
        `,
        [
            result.insertId,
            userId
        ]
    );

    if (rows.length === 0) {
        return null;
    }

    const row = rows[0];

    return {
        id: row.id,
        amount: Number(row.amount),

        startDate: row.start_date,
        endDate: row.end_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        createdAt: row.created_at,
        updatedAt: row.updated_at
    };

};

export const getBudgets = async (userId) => {

    const [rows] = await pool.query(
        `
        SELECT
            b.id,
            b.amount,
            DATE_FORMAT(
                b.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                b.end_date,
                '%Y-%m-%d'
            ) AS end_date,
            b.created_at,
            b.updated_at,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        WHERE b.user_id = ?

        ORDER BY
            b.start_date DESC,
            b.created_at DESC
        `,
        [userId]
    );

    return rows.map(row => ({
        id: row.id,

        amount: Number(row.amount),

        startDate: row.start_date,

        endDate: row.end_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        createdAt: row.created_at,

        updatedAt: row.updated_at
    }));

};

const getBudgetSpending = async (
    userId,
    categoryId,
    startDate,
    endDate
) => {

    const [rows] =
        await pool.query(
            `
            SELECT
                COALESCE(
                    SUM(t.amount),
                    0
                ) AS spent

            FROM transactions t

            INNER JOIN categories c
                ON c.id = t.category_id

            WHERE t.user_id = ?
            AND t.category_id = ?
            AND c.type = 'Expense'
            AND t.transaction_date >= ?
            AND t.transaction_date < DATE_ADD(
                ?,
                INTERVAL 1 DAY
            )
            `,
            [
                userId,
                categoryId,
                startDate,
                endDate
            ]
        );


    return Number(
        rows[0].spent
    );

};

export const getBudgetById = async (
    budgetId,
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            b.id,
            b.amount,
            b.start_date,
            b.end_date,
            b.created_at,
            b.updated_at,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        WHERE b.id = ?
        AND b.user_id = ?
        `,
        [
            budgetId,
            userId
        ]
    );

    if (rows.length === 0) {

        const error = new Error(
            "Budget not found."
        );

        error.statusCode = 404;

        throw error;
    }

    const row = rows[0];

    const spent = await getBudgetSpending(
        userId,
        row.category_id,
        row.start_date,
        row.end_date
    );

    const budgetAmount = Number(
        row.amount
    );

    const remaining = Math.max(
        budgetAmount - spent,
        0
    );

    const percentage =
        budgetAmount > 0
            ? Number(
                (
                    (spent / budgetAmount) * 100
                ).toFixed(2)
            )
            : 0;

    return {

        id: row.id,

        amount: budgetAmount,

        startDate: row.start_date,

        endDate: row.end_date,

        category: {

            id: row.category_id,

            name: row.category_name,

            type: row.category_type

        },

        spending: {

            spent,

            remaining,

            percentage

        },

        createdAt: row.created_at,

        updatedAt: row.updated_at

    };

};

export const updateBudget = async (
    budgetId,
    userId,
    budgetData
) => {

    const {
        categoryId,
        amount,
        startDate,
        endDate
    } = budgetData;

    // Check whether the budget exists
    const [existingBudget] = await pool.query(
        `
        SELECT id
        FROM budgets
        WHERE id = ?
        AND user_id = ?
        `,
        [
            budgetId,
            userId
        ]
    );

    if (existingBudget.length === 0) {

        const error = new Error(
            "Budget not found."
        );

        error.statusCode = 404;

        throw error;
    }

    // Check category
    const [categories] = await pool.query(
        `
        SELECT
            id,
            name,
            type
        FROM categories
        WHERE id = ?
        `,
        [categoryId]
    );

    if (categories.length === 0) {

        const error = new Error(
            "Category not found."
        );

        error.statusCode = 404;

        throw error;
    }

    const category = categories[0];

    // Budget only allowed for Expense categories
    if (category.type !== "Expense") {

        const error = new Error(
            "Budgets can only be created for expense categories."
        );

        error.statusCode = 400;

        throw error;
    }

    // Check overlapping budgets
    // Exclude the budget being updated
    const [overlappingBudgets] = await pool.query(
        `
        SELECT id
        FROM budgets
        WHERE user_id = ?
        AND category_id = ?
        AND id != ?
        AND start_date <= ?
        AND end_date >= ?
        `,
        [
            userId,
            categoryId,
            budgetId,
            endDate,
            startDate
        ]
    );

    if (overlappingBudgets.length > 0) {

        const error = new Error(
            "A budget already exists for this category during the selected period."
        );

        error.statusCode = 409;

        throw error;
    }

    // Update budget
    await pool.query(
        `
        UPDATE budgets
        SET
            category_id = ?,
            amount = ?,
            start_date = ?,
            end_date = ?
        WHERE id = ?
        AND user_id = ?
        `,
        [
            categoryId,
            amount,
            startDate,
            endDate,
            budgetId,
            userId
        ]
    );

    // Get updated budget
    const [rows] = await pool.query(
        `
        SELECT
            b.id,
            b.amount,
            b.start_date,
            b.end_date,
            b.created_at,
            b.updated_at,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        WHERE b.id = ?
        AND b.user_id = ?
        `,
        [
            budgetId,
            userId
        ]
    );

    const row = rows[0];

    return {
        id: row.id,

        amount: Number(row.amount),

        startDate: row.start_date,

        endDate: row.end_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        createdAt: row.created_at,

        updatedAt: row.updated_at
    };

};

export const deleteBudget = async (
    budgetId,
    userId
) => {

    // Check whether the budget exists
    const [existingBudget] = await pool.query(
        `
        SELECT id
        FROM budgets
        WHERE id = ?
        AND user_id = ?
        `,
        [
            budgetId,
            userId
        ]
    );

    if (existingBudget.length === 0) {

        const error = new Error(
            "Budget not found."
        );

        error.statusCode = 404;

        throw error;
    }

    // Delete budget
    await pool.query(
        `
        DELETE FROM budgets
        WHERE id = ?
        AND user_id = ?
        `,
        [
            budgetId,
            userId
        ]
    );

};

export const getBudgetSummary = async (
    userId
) => {

    const [budgets] = await pool.query(
        `
        SELECT
            b.id,
            b.amount,
            b.start_date,
            b.end_date,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        WHERE b.user_id = ?

        ORDER BY
            b.start_date DESC,
            b.created_at DESC
        `,
        [userId]
    );

    let totalBudgetAmount = 0;
    let totalSpent = 0;

    const budgetDetails = [];

    for (const budget of budgets) {

        const budgetAmount =
            Number(budget.amount);

        const spent =
            await getBudgetSpending(
                userId,
                budget.category_id,
                budget.start_date,
                budget.end_date
            );

        const remaining =
            Math.max(
                budgetAmount - spent,
                0
            );

        const percentage =
            budgetAmount > 0
                ? Number(
                    (
                        (spent / budgetAmount) * 100
                    ).toFixed(2)
                )
                : 0;

        let status = "On Track";

        if (percentage >= 100) {

            status = "Exceeded";

        } else if (percentage >= 80) {

            status = "Warning";

        }

        totalBudgetAmount += budgetAmount;
        totalSpent += spent;

        budgetDetails.push({

            id: budget.id,

            category: {

                id: budget.category_id,

                name: budget.category_name,

                type: budget.category_type

            },

            amount: budgetAmount,

            spent,

            remaining,

            percentage,

            status,

            startDate: budget.start_date,

            endDate: budget.end_date

        });

    }

    const totalRemaining =
        Math.max(
            totalBudgetAmount - totalSpent,
            0
        );

    const overallPercentage =
        totalBudgetAmount > 0
            ? Number(
                (
                    (totalSpent / totalBudgetAmount) * 100
                ).toFixed(2)
            )
            : 0;

    return {

        summary: {

            totalBudgets:
                budgets.length,

            totalBudgetAmount,

            totalSpent,

            totalRemaining,

            overallPercentage

        },

        budgets: budgetDetails

    };

};

export const getBudgetVsActual = async (
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            b.id AS budget_id,
            b.amount AS budget_amount,
            DATE_FORMAT(
                b.start_date,
                '%Y-%m-%d'
            ) AS start_date,
            DATE_FORMAT(
                b.end_date,
                '%Y-%m-%d'
            ) AS end_date,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            COALESCE(
                SUM(
                    CASE
                        WHEN c.type = 'Expense'
                        THEN t.amount
                        ELSE 0
                    END
                ),
                0
            ) AS actual_spending

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        LEFT JOIN transactions t
            ON t.user_id = b.user_id
            AND t.category_id = b.category_id
            AND t.transaction_date >= b.start_date
            AND t.transaction_date < DATE_ADD(
                b.end_date,
                INTERVAL 1 DAY
            )

        WHERE b.user_id = ?

        GROUP BY
            b.id,
            b.amount,
            b.start_date,
            b.end_date,
            c.id,
            c.name,
            c.type,
            b.created_at

        ORDER BY
            b.start_date DESC,
            b.created_at DESC
        `,
        [userId]
    );

    let totalBudgeted = 0;
    let totalActual = 0;

    const budgets = rows.map((row) => {

        const budgeted =
            Number(row.budget_amount);

        const actual =
            Number(row.actual_spending);

        const variance =
            Number(
                (budgeted - actual).toFixed(2)
            );

        const utilization =
            budgeted > 0
                ? Number(
                    (
                        (actual / budgeted) * 100
                    ).toFixed(2)
                )
                : 0;

        let status = "Under Budget";

        if (utilization >= 100) {

            status = "Over Budget";

        } else if (utilization >= 80) {

            status = "Near Limit";

        }

        totalBudgeted += budgeted;
        totalActual += actual;

        return {

            budgetId: row.budget_id,

            category: {
                id: row.category_id,
                name: row.category_name,
                type: row.category_type
            },

            budgeted,

            actual,

            variance,

            utilization,

            status,

            startDate: row.start_date,

            endDate: row.end_date

        };

    });

    const totalVariance =
        Number(
            (totalBudgeted - totalActual).toFixed(2)
        );

    const overallUtilization =
        totalBudgeted > 0
            ? Number(
                (
                    (totalActual / totalBudgeted) * 100
                ).toFixed(2)
            )
            : 0;

    return {

        summary: {

            totalBudgeted,

            totalActual,

            totalVariance,

            overallUtilization

        },

        budgets

    };

};

export const getSpendingAlerts = async (
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            b.id AS budget_id,
            b.amount AS budget_amount,
            DATE_FORMAT(
                b.start_date,
                '%Y-%m-%d'
            ) AS start_date,
            DATE_FORMAT(
                b.end_date,
                '%Y-%m-%d'
            ) AS end_date,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            COALESCE(
                SUM(t.amount),
                0
            ) AS actual_spending

        FROM budgets b

        INNER JOIN categories c
            ON c.id = b.category_id

        LEFT JOIN transactions t
            ON t.user_id = b.user_id
            AND t.category_id = b.category_id
            AND t.transaction_date >= b.start_date
            AND t.transaction_date < DATE_ADD(
                b.end_date,
                INTERVAL 1 DAY
            )

        WHERE b.user_id = ?
        AND c.type = 'Expense'

        GROUP BY
            b.id,
            b.amount,
            b.start_date,
            b.end_date,
            c.id,
            c.name,
            c.type,
            b.created_at

        ORDER BY
            b.start_date DESC,
            b.created_at DESC
        `,
        [userId]
    );

    const budgetUsage = rows.map((row) => {

        const budgeted =
            Number(row.budget_amount);

        const spent =
            Number(row.actual_spending);

        const remaining =
            Math.max(
                budgeted - spent,
                0
            );

        const percentage =
            budgeted > 0
                ? Number(
                    (
                        (spent / budgeted) * 100
                    ).toFixed(2)
                )
                : 0;

        return {

            budgetId: row.budget_id,

            category: {
                id: row.category_id,
                name: row.category_name,
                type: row.category_type
            },

            budgeted,

            spent,

            remaining,

            percentage,

            startDate: row.start_date,

            endDate: row.end_date

        };

    });

    const alerts = budgetUsage
        .filter(
            (budget) =>
                budget.percentage >= 80
        )
        .map((budget) => {

            if (budget.percentage > 100) {

                const overspent =
                    Number(
                        (
                            budget.spent -
                            budget.budgeted
                        ).toFixed(2)
                    );

                return {

                    ...budget,

                    overspent,

                    alertType: "OVERSPENT",

                    message:
                        `You have exceeded your ${budget.category.name} budget by ${overspent}.`

                };

            }

            if (budget.percentage === 100) {

                return {

                    ...budget,

                    overspent: 0,

                    alertType: "LIMIT_REACHED",

                    message:
                        `You have reached your ${budget.category.name} budget limit.`

                };

            }

            return {

                ...budget,

                overspent: 0,

                alertType: "WARNING",

                message:
                    `You have used ${budget.percentage}% of your ${budget.category.name} budget.`

            };

        });


    const warnings =
        alerts.filter(
            (alert) =>
                alert.alertType === "WARNING"
        ).length;


    const limitReached =
        alerts.filter(
            (alert) =>
                alert.alertType === "LIMIT_REACHED"
        ).length;


    const overspent =
        alerts.filter(
            (alert) =>
                alert.alertType === "OVERSPENT"
        ).length;


    return {

        summary: {

            totalAlerts:
                alerts.length,

            warnings,

            limitReached,

            overspent

        },

        alerts

    };

    };