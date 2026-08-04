import pool from "../config/db.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";
import ApiError from "../utils/ApiError.js";
import { createDefaultCategories } from "./category.service.js";

export const registerUser = async ({ name, email, password }) => {

    // Check existing email
    const [existingUser] = await pool.query(
        "SELECT id FROM users WHERE email = ?",
        [email]
    );

    if (existingUser.length > 0) {
        throw new Error("Email already exists.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await pool.query(
        `
        INSERT INTO users(name, email, password)
        VALUES (?, ?, ?)
        `,
        [name, email, hashedPassword]
    );

    await createDefaultCategories(result.insertId);

    return {
        id: result.insertId,
        name,
        email
    };
};

export const loginUser = async ({ email, password }) => {

    const [users] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    if (users.length === 0) {
        throw new Error("Invalid email or password.");
    }

    const user = users[0];

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new Error("Invalid email or password.");
    }

    const token = generateToken({
        id: user.id,
        email: user.email
    });

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};

export const getUserProfile = async (userId) => {

    const [users] = await pool.query(
        `
        SELECT
            id,
            name,
            email,
            created_at,
            updated_at
        FROM users
        WHERE id = ?
        `,
        [userId]
    );

    if (users.length === 0) {
        throw new Error("User not found.");
    }

    return users[0];
};

export const updateUserProfile = async (
    userId,
    { name, email }
) => {

    const [existing] = await pool.query(
        `
        SELECT id
        FROM users
        WHERE email = ?
        AND id <> ?
        `,
        [email, userId]
    );

    if (existing.length > 0) {
        throw new ApiError("Email already exists.", 400);
    }

    await pool.query(
        `
        UPDATE users
        SET
            name = ?,
            email = ?
        WHERE id = ?
        `,
        [name, email, userId]
    );

    return await getUserProfile(userId);

};

export const changeUserPassword = async (
    userId,
    currentPassword,
    newPassword
) => {

    const [users] = await pool.query(
        `
        SELECT password
        FROM users
        WHERE id = ?
        `,
        [userId]
    );

    if (users.length === 0) {
        throw new ApiError("User not found.", 404);
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!isMatch) {
        throw new ApiError(
            "Current password is incorrect.",
            400
        );
    }

    const hashedPassword = await bcrypt.hash(
        newPassword,
        10
    );

    await pool.query(
        `
        UPDATE users
        SET password = ?
        WHERE id = ?
        `,
        [hashedPassword, userId]
    );

    return;
};