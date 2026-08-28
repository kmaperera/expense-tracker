import pool from "../config/db.js";
import { mapRecurringTransaction } from "../utils/recurring.mapper.js";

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
            DATE_FORMAT(
                rt.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                rt.next_run_date,
                '%Y-%m-%d'
            ) AS next_run_date,

            DATE_FORMAT(
                rt.end_date,
                '%Y-%m-%d'
            ) AS end_date,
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

    return mapRecurringTransaction(
        rows[0]
    );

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
            DATE_FORMAT(
                rt.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                rt.next_run_date,
                '%Y-%m-%d'
            ) AS next_run_date,

            DATE_FORMAT(
                rt.end_date,
                '%Y-%m-%d'
            ) AS end_date,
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

    return rows.map(
        mapRecurringTransaction
    );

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
            DATE_FORMAT(
                rt.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                rt.next_run_date,
                '%Y-%m-%d'
            ) AS next_run_date,

            DATE_FORMAT(
                rt.end_date,
                '%Y-%m-%d'
            ) AS end_date,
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

    return mapRecurringTransaction(
        rows[0]
    );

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
            DATE_FORMAT(
                rt.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                rt.next_run_date,
                '%Y-%m-%d'
            ) AS next_run_date,

            DATE_FORMAT(
                rt.end_date,
                '%Y-%m-%d'
            ) AS end_date,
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

    return mapRecurringTransaction(
        rows[0]
    );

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

export const generateDueTransactions = async (
    userId
) => {

    const connection =
        await pool.getConnection();

    try {

        await connection.beginTransaction();

        const generatedTransactions = [];

        let hasDueTransactions = true;

        while (hasDueTransactions) {

            const [dueTransactions] =
                await connection.query(
                    `
                    SELECT
                        rt.id,
                        rt.user_id,
                        rt.category_id,
                        rt.title,
                        rt.amount,
                        rt.description,
                        rt.frequency,
                        rt.next_run_date,
                        rt.end_date

                    FROM recurring_transactions rt

                    WHERE rt.user_id = ?
                    AND rt.is_active = TRUE
                    AND rt.next_run_date <= CURDATE()
                    AND (
                        rt.end_date IS NULL
                        OR rt.next_run_date <= rt.end_date
                    )

                    ORDER BY rt.next_run_date ASC

                    FOR UPDATE
                    `,
                    [userId]
                );

            if (dueTransactions.length === 0) {

                hasDueTransactions = false;

                break;
            }

            for (const recurring of dueTransactions) {

                const [transactionResult] =
                    await connection.query(
                        `
                        INSERT INTO transactions (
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
                            recurring.category_id,
                            recurring.title,
                            recurring.amount,
                            recurring.description,
                            recurring.next_run_date
                        ]
                    );

                generatedTransactions.push({
                    transactionId:
                        transactionResult.insertId,

                    recurringTransactionId:
                        recurring.id,

                    title:
                        recurring.title,

                    amount:
                        Number(recurring.amount),

                    transactionDate:
                        recurring.next_run_date
                });

                await connection.query(
                    `
                    UPDATE recurring_transactions

                    SET next_run_date =
                        CASE frequency

                            WHEN 'Daily'
                            THEN DATE_ADD(
                                next_run_date,
                                INTERVAL 1 DAY
                            )

                            WHEN 'Weekly'
                            THEN DATE_ADD(
                                next_run_date,
                                INTERVAL 1 WEEK
                            )

                            WHEN 'Monthly'
                            THEN DATE_ADD(
                                next_run_date,
                                INTERVAL 1 MONTH
                            )

                            WHEN 'Yearly'
                            THEN DATE_ADD(
                                next_run_date,
                                INTERVAL 1 YEAR
                            )

                        END

                    WHERE id = ?
                    AND user_id = ?
                    `,
                    [
                        recurring.id,
                        userId
                    ]
                );

                await connection.query(
                    `
                    UPDATE recurring_transactions

                    SET is_active = FALSE

                    WHERE id = ?
                    AND user_id = ?
                    AND end_date IS NOT NULL
                    AND next_run_date > end_date
                    `,
                    [
                        recurring.id,
                        userId
                    ]
                );

            }

        }

        await connection.commit();

        return {

            generatedCount:
                generatedTransactions.length,

            transactions:
                generatedTransactions

        };

    } catch (error) {

        await connection.rollback();

        throw error;

    } finally {

        connection.release();

    }

};

export const getRecurringTransactionsSummary = async (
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
            DATE_FORMAT(
                rt.start_date,
                '%Y-%m-%d'
            ) AS start_date,

            DATE_FORMAT(
                rt.next_run_date,
                '%Y-%m-%d'
            ) AS next_run_date,

            DATE_FORMAT(
                rt.end_date,
                '%Y-%m-%d'
            ) AS end_date,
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
        `,
        [userId]
    );

    const recurringTransactions =
        rows.map(
            mapRecurringTransaction
        );


    const totalRecurringTransactions =
        recurringTransactions.length;


    const activeRecurringTransactions =
        recurringTransactions.filter(
            (recurring) =>
                recurring.isActive
        ).length;


    const inactiveRecurringTransactions =
        recurringTransactions.filter(
            (recurring) =>
                recurring.status === "INACTIVE"
        ).length;


    const dueRecurringTransactions =
        recurringTransactions.filter(
            (recurring) =>
                recurring.status === "DUE"
        ).length;


    const upcomingRecurringTransactions =
        recurringTransactions.filter(
            (recurring) =>
                recurring.status === "UPCOMING"
        ).length;


    const endedRecurringTransactions =
        recurringTransactions.filter(
            (recurring) =>
                recurring.status === "ENDED"
        ).length;


    const totalRecurringIncome =
        recurringTransactions
            .filter(
                (recurring) =>
                    recurring.category.type === "Income"
            )
            .reduce(
                (total, recurring) =>
                    total + recurring.amount,
                0
            );


    const totalRecurringExpense =
        recurringTransactions
            .filter(
                (recurring) =>
                    recurring.category.type === "Expense"
            )
            .reduce(
                (total, recurring) =>
                    total + recurring.amount,
                0
            );


    return {

        totalRecurringTransactions,

        activeRecurringTransactions,

        inactiveRecurringTransactions,

        dueRecurringTransactions,

        upcomingRecurringTransactions,

        endedRecurringTransactions,

        totalRecurringIncome:
            Number(
                totalRecurringIncome.toFixed(2)
            ),

        totalRecurringExpense:
            Number(
                totalRecurringExpense.toFixed(2)
            )

    };

};