import pool from "../config/database.js";

const findUserByEmail = async (email) => {
    const result = await pool.query(
        `
        SELECT id, first_name, last_name, email,
               password_hash, phone, role, is_active,
               created_at, updated_at
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0] || null;
};

const createUser = async ({
    firstName,
    lastName,
    email,
    passwordHash,
    phone,
}) => {
    const result = await pool.query(
        `
        INSERT INTO users (
            first_name,
            last_name,
            email,
            password_hash,
            phone
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
            id,
            first_name,
            last_name,
            email,
            phone,
            role,
            is_active,
            created_at,
            updated_at
        `,
        [
            firstName,
            lastName,
            email,
            passwordHash,
            phone || null,
        ]
    );

    return result.rows[0];
};
const findUserById = async (userId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            first_name,
            last_name,
            email,
            phone,
            role,
            is_active,
            created_at,
            updated_at
        FROM users
        WHERE id = $1
        `,
        [userId]
    );

    return result.rows[0] || null;
};

const updateUserRole = async (userId, role) => {
    const result = await pool.query(
        `
        UPDATE users
        SET
            role = $1,
            updated_at = NOW()
        WHERE id = $2
        RETURNING
            id,
            first_name,
            last_name,
            email,
            phone,
            role,
            is_active,
            created_at,
            updated_at
        `,
        [role, userId]
    );

    return result.rows[0] || null;
};
export {
    findUserByEmail,
    findUserById,
    createUser,
    updateUserRole,
};