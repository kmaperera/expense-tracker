import pool from "../config/db.js";

export const createRecurringTransaction = async (
    userId,
    recurringData
) => {

    const {
        categoryId,
        title,
        amount,
        description,
        frequency,
        startDate,
        nextRunDate,
        endDate,
        isActive = true
    } = recurringData;

    const [categoryRows] = await pool.query(
        `
        SELECT
            id,
            name,
            type

        FROM categories

        WHERE id = ?
        AND (
            user_id = ?
            OR user_id IS NULL
        )
        `,
        [
            categoryId,
            userId
        ]
    );

    if (categoryRows.length === 0) {

        const error =
            new Error(
                "Category not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const [result] = await pool.query(
        `
        INSERT INTO recurring_transactions (
            user_id,
            category_id,
            title,
            amount,
            description,
            frequency,
            start_date,
            next_run_date,
            end_date,
            is_active
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            userId,
            categoryId,
            title,
            amount,
            description || null,
            frequency,
            startDate,
            nextRunDate,
            endDate || null,
            isActive
        ]
    );

    const [rows] = await pool.query(
        `
        SELECT
            rt.id,
            rt.title,
            rt.amount,
            rt.description,
            rt.frequency,
            rt.start_date,
            rt.next_run_date,
            rt.end_date,
            rt.is_active,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            rt.created_at,
            rt.updated_at

        FROM recurring_transactions rt

        INNER JOIN categories c
            ON c.id = rt.category_id

        WHERE rt.id = ?
        AND rt.user_id = ?
        `,
        [
            result.insertId,
            userId
        ]
    );

    const recurring = rows[0];

    return {

        id: recurring.id,

        title: recurring.title,

        amount:
            Number(recurring.amount),

        description:
            recurring.description,

        frequency:
            recurring.frequency,

        startDate:
            recurring.start_date,

        nextRunDate:
            recurring.next_run_date,

        endDate:
            recurring.end_date,

        isActive:
            Boolean(recurring.is_active),

        category: {
            id: recurring.category_id,
            name: recurring.category_name,
            type: recurring.category_type
        },

        createdAt:
            recurring.created_at,

        updatedAt:
            recurring.updated_at

    };

};

export const getRecurringTransactions = async (
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            rt.id,
            rt.title,
            rt.amount,
            rt.description,
            rt.frequency,
            rt.start_date,
            rt.next_run_date,
            rt.end_date,
            rt.is_active,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            rt.created_at,
            rt.updated_at

        FROM recurring_transactions rt

        INNER JOIN categories c
            ON c.id = rt.category_id

        WHERE rt.user_id = ?

        ORDER BY
            rt.next_run_date ASC,
            rt.created_at DESC
        `,
        [userId]
    );

    return rows.map((recurring) => ({

        id: recurring.id,

        title: recurring.title,

        amount:
            Number(recurring.amount),

        description:
            recurring.description,

        frequency:
            recurring.frequency,

        startDate:
            recurring.start_date,

        nextRunDate:
            recurring.next_run_date,

        endDate:
            recurring.end_date,

        isActive:
            Boolean(recurring.is_active),

        category: {
            id: recurring.category_id,
            name: recurring.category_name,
            type: recurring.category_type
        },

        createdAt:
            recurring.created_at,

        updatedAt:
            recurring.updated_at

    }));

};

export const getRecurringTransactionById = async (
    recurringId,
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            rt.id,
            rt.title,
            rt.amount,
            rt.description,
            rt.frequency,
            rt.start_date,
            rt.next_run_date,
            rt.end_date,
            rt.is_active,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            rt.created_at,
            rt.updated_at

        FROM recurring_transactions rt

        INNER JOIN categories c
            ON c.id = rt.category_id

        WHERE rt.id = ?
        AND rt.user_id = ?
        `,
        [
            recurringId,
            userId
        ]
    );

    if (rows.length === 0) {

        const error =
            new Error(
                "Recurring transaction not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const recurring = rows[0];

    return {

        id: recurring.id,

        title: recurring.title,

        amount:
            Number(recurring.amount),

        description:
            recurring.description,

        frequency:
            recurring.frequency,

        startDate:
            recurring.start_date,

        nextRunDate:
            recurring.next_run_date,

        endDate:
            recurring.end_date,

        isActive:
            Boolean(recurring.is_active),

        category: {
            id: recurring.category_id,
            name: recurring.category_name,
            type: recurring.category_type
        },

        createdAt:
            recurring.created_at,

        updatedAt:
            recurring.updated_at

    };

};

export const updateRecurringTransaction = async (
    recurringId,
    userId,
    recurringData
) => {

    const {
        categoryId,
        title,
        amount,
        description,
        frequency,
        startDate,
        nextRunDate,
        endDate,
        isActive
    } = recurringData;

    const [categoryRows] = await pool.query(
        `
        SELECT
            id,
            name,
            type

        FROM categories

        WHERE id = ?
        AND (
            user_id = ?
            OR user_id IS NULL
        )
        `,
        [
            categoryId,
            userId
        ]
    );

    if (categoryRows.length === 0) {

        const error =
            new Error(
                "Category not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const [result] = await pool.query(
        `
        UPDATE recurring_transactions

        SET
            category_id = ?,
            title = ?,
            amount = ?,
            description = ?,
            frequency = ?,
            start_date = ?,
            next_run_date = ?,
            end_date = ?,
            is_active = ?

        WHERE id = ?
        AND user_id = ?
        `,
        [
            categoryId,
            title,
            amount,
            description || null,
            frequency,
            startDate,
            nextRunDate,
            endDate || null,
            isActive,
            recurringId,
            userId
        ]
    );

    if (result.affectedRows === 0) {

        const error =
            new Error(
                "Recurring transaction not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const [rows] = await pool.query(
        `
        SELECT
            rt.id,
            rt.title,
            rt.amount,
            rt.description,
            rt.frequency,
            rt.start_date,
            rt.next_run_date,
            rt.end_date,
            rt.is_active,

            c.id AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            rt.created_at,
            rt.updated_at

        FROM recurring_transactions rt

        INNER JOIN categories c
            ON c.id = rt.category_id

        WHERE rt.id = ?
        AND rt.user_id = ?
        `,
        [
            recurringId,
            userId
        ]
    );

    const recurring = rows[0];

    return {

        id: recurring.id,

        title: recurring.title,

        amount:
            Number(recurring.amount),

        description:
            recurring.description,

        frequency:
            recurring.frequency,

        startDate:
            recurring.start_date,

        nextRunDate:
            recurring.next_run_date,

        endDate:
            recurring.end_date,

        isActive:
            Boolean(recurring.is_active),

        category: {
            id: recurring.category_id,
            name: recurring.category_name,
            type: recurring.category_type
        },

        createdAt:
            recurring.created_at,

        updatedAt:
            recurring.updated_at

    };

};

export const deleteRecurringTransaction = async (
    recurringId,
    userId
) => {

    const [result] = await pool.query(
        `
        DELETE FROM recurring_transactions

        WHERE id = ?
        AND user_id = ?
        `,
        [
            recurringId,
            userId
        ]
    );

    if (result.affectedRows === 0) {

        const error =
            new Error(
                "Recurring transaction not found."
            );

        error.statusCode = 404;

        throw error;
    }

    return true;
};