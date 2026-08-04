import pool from "../config/db.js";
import { DEFAULT_CATEGORIES } from "../constants/defaultCategories.js";

export const createDefaultCategories = async (userId) => {

    const values = DEFAULT_CATEGORIES.map(category => [
        userId,
        category.name,
        category.type,
        true
    ]);

    await pool.query(
        `
        INSERT INTO categories
        (user_id, name, type, is_system)
        VALUES ?
        `,
        [values]
    );

};

export const getUserCategories = async (userId) => {

    const [categories] = await pool.query(
        `
        SELECT
            id,
            name,
            type,
            is_system,
            created_at,
            updated_at
        FROM categories
        WHERE user_id = ?
        ORDER BY
            type ASC,
            name ASC
        `,
        [userId]
    );

    return categories;

};

export const getUserCategoriesByType = async (
    userId,
    type
) => {

    const [categories] = await pool.query(
        `
        SELECT
            id,
            name,
            type,
            is_system,
            created_at,
            updated_at
        FROM categories
        WHERE
            user_id = ?
            AND type = ?
        ORDER BY name ASC
        `,
        [userId, type]
    );

    return categories;
};