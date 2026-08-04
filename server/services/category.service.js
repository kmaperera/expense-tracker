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