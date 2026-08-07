import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";
import { findCategoryById } from "./category.service.js";
import { mapTransaction } from "../utils/transaction.mapper.js";
import { TRANSACTION_SELECT } from "../constants/transaction.select.js";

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

export const getTransactions = async (
    userId,
    options = {}
) => {

    const {
        search = "",
        type,
        categoryId,
        startDate,
        endDate,
        sortBy = "transactionDate",
        order = "desc"
    } = options;

    const sortFields = {

        transactionDate: "t.transaction_date",

        amount: "t.amount",

        title: "t.title",

        createdAt: "t.created_at"

    };

    let query = `
        ${TRANSACTION_SELECT}

        WHERE t.user_id = ?
    `;

    const values = [userId];

    if (search.trim()) {

        query += `
            AND (
                t.title LIKE ?
                OR t.description LIKE ?
            )
        `;

        const keyword = `%${search.trim()}%`;

        values.push(keyword, keyword);

    }

    if (type) {

        query += `
            AND c.type = ?
        `;

        values.push(type);

    }

    if (categoryId) {

        query += `
            AND c.id = ?
        `;

        values.push(categoryId);

    }

    if (startDate) {

        query += `
            AND t.transaction_date >= ?
        `;

        values.push(startDate);

    }

    if (endDate) {

        query += `
            AND t.transaction_date <= ?
        `;

        values.push(endDate);

    }

    const sortColumn =
        sortFields[sortBy] ||
        sortFields.transactionDate;

    query += `
        ORDER BY
            ${sortColumn} ${order.toUpperCase()},
            t.created_at DESC
    `;

    const [rows] = await pool.query(
        query,
        values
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