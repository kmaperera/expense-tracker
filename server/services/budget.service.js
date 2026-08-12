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

    // Budget should only be for Expense categories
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

    return rows[0];

};