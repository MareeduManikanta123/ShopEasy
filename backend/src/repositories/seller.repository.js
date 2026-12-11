import pool from "../config/database.js";

const createSeller = async ({
    userId,
    storeName,
    storeSlug,
}) => {
    const result = await pool.query(
        `
        INSERT INTO sellers (
            user_id,
            store_name,
            store_slug
        )
        VALUES ($1, $2, $3)
        RETURNING
            id,
            user_id,
            store_name,
            store_slug,
            is_active,
            created_at,
            updated_at
        `,
        [userId, storeName, storeSlug]
    );

    return result.rows[0];
};

const findSellerByUserId = async (userId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            is_active,
            created_at,
            updated_at
        FROM sellers
        WHERE user_id = $1
        `,
        [userId]
    );

    return result.rows[0] || null;
};

const findSellerBySlug = async (storeSlug) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            is_active,
            created_at,
            updated_at
        FROM sellers
        WHERE store_slug = $1
        `,
        [storeSlug]
    );

    return result.rows[0] || null;
};

const findSellerById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            is_active,
            created_at,
            updated_at
        FROM sellers
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

export {
    createSeller,
    findSellerByUserId,
    findSellerBySlug,
    findSellerById,
};