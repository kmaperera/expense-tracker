import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";
import { findCategoryById } from "./category.service.js";

export const createTransaction = async (
    userId,
    transactionData
) => {

    const {
        category_id,
        title,
        amount,
        description,
        transaction_date
    } = transactionData;

    // Check whether the category exists and belongs to the user
    const category = await findCategoryById(
        category_id,
        userId
    );

    if (!category) {
        throw new ApiError(
            "Invalid category.",
            404
        );
    }

    const [result] = await pool.query(
        `
        INSERT INTO transactions
        (
            user_id,
            category_id,
            title,
            amount,
            description,
            transaction_date
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
            userId,
            category_id,
            title,
            amount,
            description || null,
            transaction_date
        ]
    );

    const [rows] = await pool.query(
        `
        SELECT
            t.id,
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
            ON t.category_id = c.id
        WHERE 
            t.id = ?
            AND t.user_id = ?
        `,
        [result.insertId, userId]
    );

    return rows[0];
};

export const getTransactions = async (userId) => {

    const [rows] = await pool.query(
        `
        SELECT
            t.id,
            t.title,
            t.amount,
            t.description,
            t.transaction_date,

            c.id   AS category_id,
            c.name AS category_name,
            c.type AS category_type,

            t.created_at,
            t.updated_at

        FROM transactions t

        INNER JOIN categories c
            ON t.category_id = c.id

        WHERE t.user_id = ?

        ORDER BY
            t.transaction_date DESC,
            t.created_at DESC
        `,
        [userId]
    );

    return rows.map(mapTransaction);

};

const mapTransaction = (row) => {

    if (!row) return null;

    return {
        id: row.id,
        title: row.title,
        amount: row.amount,
        description: row.description,
        transaction_date: row.transaction_date,

        category: {
            id: row.category_id,
            name: row.category_name,
            type: row.category_type
        },

        created_at: row.created_at,
        updated_at: row.updated_at
    };

};

export const getTransactionById = async (
    transactionId,
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            t.id,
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

        WHERE
            t.id = ?
            AND t.user_id = ?
        `,
        [transactionId, userId]
    );

    if (rows.length === 0) {
        throw new ApiError(
            "Transaction not found.",
            404
        );
    }

    return mapTransaction(rows[0]);

};