import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";
import { findCategoryById } from "./category.service.js";

const TRANSACTION_SELECT = `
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
`;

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

const findTransactionById = async (
    transactionId,
    userId
) => {

    const [rows] = await pool.query(
        `
        ${TRANSACTION_SELECT}

        WHERE
            t.id = ?
            AND t.user_id = ?
        `,
        [transactionId, userId]
    );

    return rows[0] || null;

};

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

    const transaction = await findTransactionById(
        result.insertId,
        userId
    );

    return mapTransaction(transaction);

};

export const getTransactions = async (userId) => {

    const [rows] = await pool.query(
        `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?

        ORDER BY
            t.transaction_date DESC,
            t.created_at DESC
        `,
        [userId]
    );

return rows.map(mapTransaction);

};

export const getTransactionById = async (
    transactionId,
    userId
) => {

    const transaction = await findTransactionById(
        transactionId,
        userId
    );

    if (!transaction) {
        throw new ApiError(
            "Transaction not found.",
            404
        );
    }

    return mapTransaction(transaction);

};

export const updateTransaction = async (
    transactionId,
    userId,
    transactionData
) => {

    const transaction = await findTransactionById(
        transactionId,
        userId
    );

    if (!transaction) {
        throw new ApiError(
            "Transaction not found.",
            404
        );
    }

    const category = await findCategoryById(
        transactionData.category_id,
        userId
    );

    if (!category) {
        throw new ApiError(
            "Invalid category.",
            404
        );
    }

    await pool.query(
        `
        UPDATE transactions
        SET
            category_id = ?,
            title = ?,
            amount = ?,
            description = ?,
            transaction_date = ?
        WHERE
            id = ?
            AND user_id = ?
        `,
        [
            transactionData.category_id,
            transactionData.title,
            transactionData.amount,
            transactionData.description || null,
            transactionData.transaction_date,
            transactionId,
            userId
        ]
    );

    const updatedTransaction = await findTransactionById(
        transactionId,
        userId
    );

    return mapTransaction(updatedTransaction);

};

export const deleteTransaction = async (
    transactionId,
    userId
) => {

    const transaction = await findTransactionById(
        transactionId,
        userId
    );

    if (!transaction) {
        throw new ApiError(
            "Transaction not found.",
            404
        );
    }

    await pool.query(
        `
        DELETE FROM transactions
        WHERE
            id = ?
            AND user_id = ?
        `,
        [
            transactionId,
            userId
        ]
    );

    return;
};