import pool from "../config/db.js";
import { DEFAULT_CATEGORIES } from "../constants/defaultCategories.js";
import ApiError from "../utils/ApiError.js";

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

const categoryExists = async (userId, name, type) => {

    const [rows] = await pool.query(
        `
        SELECT id
        FROM categories
        WHERE
            user_id = ?
            AND name = ?
            AND type = ?
        `,
        [userId, name, type]
    );

    return rows.length > 0;
};

export const createCategory = async (
    userId,
    { name, type }
) => {

    const exists = await categoryExists(
        userId,
        name,
        type
    );

    if (exists) {
        throw new ApiError(
            "Category already exists.",
            400
        );
    }

    const [result] = await pool.query(
        `
        INSERT INTO categories
        (
            user_id,
            name,
            type,
            is_system
        )
        VALUES (?, ?, ?, ?)
        `,
        [
            userId,
            name,
            type,
            false
        ]
    );

    const [rows] = await pool.query(
        `
        SELECT
            id,
            name,
            type,
            is_system,
            created_at,
            updated_at
        FROM categories
        WHERE id = ?
        `,
        [result.insertId]
    );

    return rows[0];
};

const getCategoryById = async (categoryId, userId) => {

    const [rows] = await pool.query(
        `
        SELECT *
        FROM categories
        WHERE
            id = ?
            AND user_id = ?
        `,
        [categoryId, userId]
    );

    return rows[0];
};

export const updateCategory = async (
    categoryId,
    userId,
    { name }
) => {

    const category = await getCategoryById(
        categoryId,
        userId
    );

    if (!category) {
        throw new ApiError(
            "Category not found.",
            404
        );
    }

    // Check duplicate name within the same type
    const [duplicate] = await pool.query(
        `
        SELECT id
        FROM categories
        WHERE
            user_id = ?
            AND name = ?
            AND type = ?
            AND id <> ?
        `,
        [
            userId,
            name,
            category.type,
            categoryId
        ]
    );

    if (duplicate.length > 0) {
        throw new ApiError(
            "Category already exists.",
            400
        );
    }

    await pool.query(
        `
        UPDATE categories
        SET
            name = ?
        WHERE id = ?
        `,
        [
            name,
            categoryId
        ]
    );

    return await getCategoryById(
        categoryId,
        userId
    );

};