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

export const createCategory = async (
    userId,
    { name, type }
) => {

    const exists = await categoryNameExists(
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

export const updateCategory = async (
    categoryId,
    userId,
    { name }
) => {

    const category = await findCategoryById(
        categoryId,
        userId
    );

    if (!category) {
        throw new ApiError(
            "Category not found.",
            404
        );
    }

    const exists = await categoryNameExists(
        userId,
        name,
        category.type,
        categoryId
    );

    if (exists) {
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

    return await findCategoryById(
        categoryId,
        userId
    );

};

export const findCategoryById = async (categoryId, userId) => {

    const [rows] = await pool.query(
        `
        SELECT
            id,
            user_id,
            name,
            type,
            is_system,
            created_at,
            updated_at
        FROM categories
        WHERE
            id = ?
            AND user_id = ?
        `,
        [categoryId, userId]
    );

    return rows[0] || null;
};

const categoryNameExists = async (
    userId,
    name,
    type,
    excludeId = null
) => {

    let query = `
        SELECT id
        FROM categories
        WHERE
            user_id = ?
            AND name = ?
            AND type = ?
    `;

    const params = [userId, name, type];

    if (excludeId) {
        query += " AND id <> ?";
        params.push(excludeId);
    }

    const [rows] = await pool.query(query, params);

    return rows.length > 0;
};

const isCategoryInUse = async (categoryId) => {

    const [rows] = await pool.query(
        `
        SELECT id
        FROM transactions
        WHERE category_id = ?
        LIMIT 1
        `,
        [categoryId]
    );

    return rows.length > 0;
};

export const deleteCategory = async (
    categoryId,
    userId
) => {

    const category = await findCategoryById(
        categoryId,
        userId
    );

    if (!category) {
        throw new ApiError(
            "Category not found.",
            404
        );
    }

    const inUse = await isCategoryInUse(categoryId);

    if (inUse) {
        throw new ApiError(
            "Cannot delete category because it is used by existing transactions.",
            400
        );
    }

    await pool.query(
        `
        DELETE FROM categories
        WHERE id = ?
        `,
        [categoryId]
    );

    return null;
};
