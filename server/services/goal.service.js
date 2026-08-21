import pool from "../config/db.js";

export const createGoal = async (
    userId,
    goalData
) => {

    const {
        title,
        targetAmount,
        savedAmount = 0,
        targetDate,
        description
    } = goalData;

    const [result] = await pool.query(
        `
        INSERT INTO financial_goals (
            user_id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
            userId,
            title,
            targetAmount,
            savedAmount,
            targetDate,
            description || null
        ]
    );

    const [rows] = await pool.query(
        `
        SELECT
            id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description,
            created_at,
            updated_at
        FROM financial_goals
        WHERE id = ?
        AND user_id = ?
        `,
        [
            result.insertId,
            userId
        ]
    );

    const goal = rows[0];

    return {

        id: goal.id,

        title: goal.title,

        targetAmount:
            Number(goal.target_amount),

        savedAmount:
            Number(goal.saved_amount),

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    };

};

export const getGoals = async (
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description,
            created_at,
            updated_at

        FROM financial_goals

        WHERE user_id = ?

        ORDER BY
            target_date ASC,
            created_at DESC
        `,
        [userId]
    );

    return rows.map((goal) => ({

        id: goal.id,

        title: goal.title,

        targetAmount:
            Number(goal.target_amount),

        savedAmount:
            Number(goal.saved_amount),

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    }));

};

export const getGoalById = async (
    goalId,
    userId
) => {

    const [rows] = await pool.query(
        `
        SELECT
            id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description,
            created_at,
            updated_at

        FROM financial_goals

        WHERE id = ?
        AND user_id = ?
        `,
        [
            goalId,
            userId
        ]
    );

    if (rows.length === 0) {

        const error =
            new Error(
                "Financial goal not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const goal = rows[0];

    return {

        id: goal.id,

        title: goal.title,

        targetAmount:
            Number(goal.target_amount),

        savedAmount:
            Number(goal.saved_amount),

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    };

};

export const updateGoal = async (
    goalId,
    userId,
    goalData
) => {

    const {
        title,
        targetAmount,
        savedAmount,
        targetDate,
        description
    } = goalData;

    const [result] = await pool.query(
        `
        UPDATE financial_goals

        SET
            title = ?,
            target_amount = ?,
            saved_amount = ?,
            target_date = ?,
            description = ?

        WHERE id = ?
        AND user_id = ?
        `,
        [
            title,
            targetAmount,
            savedAmount,
            targetDate,
            description || null,
            goalId,
            userId
        ]
    );

    if (result.affectedRows === 0) {

        const error =
            new Error(
                "Financial goal not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const [rows] = await pool.query(
        `
        SELECT
            id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description,
            created_at,
            updated_at

        FROM financial_goals

        WHERE id = ?
        AND user_id = ?
        `,
        [
            goalId,
            userId
        ]
    );

    const goal = rows[0];

    return {

        id: goal.id,

        title: goal.title,

        targetAmount:
            Number(goal.target_amount),

        savedAmount:
            Number(goal.saved_amount),

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    };

};

export const deleteGoal = async (
    goalId,
    userId
) => {

    const [result] = await pool.query(
        `
        DELETE FROM financial_goals

        WHERE id = ?
        AND user_id = ?
        `,
        [
            goalId,
            userId
        ]
    );

    if (result.affectedRows === 0) {

        const error =
            new Error(
                "Financial goal not found."
            );

        error.statusCode = 404;

        throw error;
    }

    return true;
};

export const updateGoalProgress = async (
    goalId,
    userId,
    amount
) => {

    const [result] = await pool.query(
        `
        UPDATE financial_goals

        SET saved_amount =
            saved_amount + ?

        WHERE id = ?
        AND user_id = ?
        `,
        [
            amount,
            goalId,
            userId
        ]
    );

    if (result.affectedRows === 0) {

        const error =
            new Error(
                "Financial goal not found."
            );

        error.statusCode = 404;

        throw error;
    }

    const [rows] = await pool.query(
        `
        SELECT
            id,
            title,
            target_amount,
            saved_amount,
            target_date,
            description,
            created_at,
            updated_at

        FROM financial_goals

        WHERE id = ?
        AND user_id = ?
        `,
        [
            goalId,
            userId
        ]
    );

    const goal = rows[0];

    return {

        id: goal.id,

        title: goal.title,

        targetAmount:
            Number(goal.target_amount),

        savedAmount:
            Number(goal.saved_amount),

        targetDate:
            goal.target_date,

        description:
            goal.description,

        createdAt:
            goal.created_at,

        updatedAt:
            goal.updated_at

    };

};