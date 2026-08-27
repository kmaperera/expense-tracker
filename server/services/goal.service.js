import pool from "../config/db.js";
import { mapGoal } from "../utils/goal.mapper.js";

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

    return mapGoal(
        rows[0]
    );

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
            DATE_FORMAT(
                target_date,
                '%Y-%m-%d'
            ) AS target_date,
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

    return rows.map(
        mapGoal
    );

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

    return mapGoal(
        rows[0]
    );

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

    return mapGoal(
        rows[0]
    );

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

    return mapGoal(
        rows[0]
    );

};

export const getGoalsSummary = async (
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
        `,
        [userId]
    );

    const goals =
        rows.map(mapGoal);

    const totalGoals =
        goals.length;

    const completedGoals =
        goals.filter(
            (goal) =>
                goal.status === "COMPLETED"
        ).length;

    const inProgressGoals =
        goals.filter(
            (goal) =>
                goal.status === "IN_PROGRESS"
        ).length;

    const overdueGoals =
        goals.filter(
            (goal) =>
                goal.status === "OVERDUE"
        ).length;


    const totalTargetAmount =
        goals.reduce(
            (total, goal) =>
                total + goal.targetAmount,
            0
        );

    const totalSavedAmount =
        goals.reduce(
            (total, goal) =>
                total + goal.savedAmount,
            0
        );

    const totalRemainingAmount =
        goals.reduce(
            (total, goal) =>
                total + goal.remainingAmount,
            0
        );


    const overallProgressPercentage =
        totalTargetAmount > 0
            ? Number(
                (
                    (
                        totalSavedAmount /
                        totalTargetAmount
                    ) * 100
                ).toFixed(2)
            )
            : 0;


    return {

        totalGoals,

        completedGoals,

        inProgressGoals,

        overdueGoals,

        totalTargetAmount:
            Number(
                totalTargetAmount.toFixed(2)
            ),

        totalSavedAmount:
            Number(
                totalSavedAmount.toFixed(2)
            ),

        totalRemainingAmount:
            Number(
                totalRemainingAmount.toFixed(2)
            ),

        overallProgressPercentage

    };

};