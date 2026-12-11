import pool from "../config/database.js";

const createApplication = async ({
    userId,
    storeName,
    storeSlug,
}) => {
    const result = await pool.query(
        `
        INSERT INTO seller_applications (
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
            status,
            created_at,
            updated_at
        `,
        [userId, storeName, storeSlug]
    );

    return result.rows[0];
};

const findApplicationByUserId = async (userId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            status,
            reviewed_by,
            reviewed_at,
            created_at,
            updated_at
        FROM seller_applications
        WHERE user_id = $1
        ORDER BY created_at DESC
        LIMIT 1
        `,
        [userId]
    );

    return result.rows[0] || null;
};

const findApplicationBySlug = async (storeSlug) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            status,
            reviewed_by,
            reviewed_at,
            created_at,
            updated_at
        FROM seller_applications
        WHERE store_slug = $1
        `,
        [storeSlug]
    );

    return result.rows[0] || null;
};

const findApplicationById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            status,
            reviewed_by,
            reviewed_at,
            created_at,
            updated_at
        FROM seller_applications
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findPendingApplications = async () => {
    const result = await pool.query(
        `
        SELECT
            id,
            user_id,
            store_name,
            store_slug,
            status,
            created_at,
            updated_at
        FROM seller_applications
        WHERE status = 'PENDING'
        ORDER BY created_at ASC
        `
    );

    return result.rows;
};

const updateApplicationStatus = async ({
    applicationId,
    status,
    reviewedBy,
}) => {
    const result = await pool.query(
        `
        UPDATE seller_applications
        SET
            status = $1,
            reviewed_by = $2,
            reviewed_at = NOW(),
            updated_at = NOW()
        WHERE id = $3
        RETURNING
            id,
            user_id,
            store_name,
            store_slug,
            status,
            reviewed_by,
            reviewed_at,
            updated_at
        `,
        [status, reviewedBy, applicationId]
    );

    return result.rows[0] || null;
};

export {
    createApplication,
    findApplicationByUserId,
    findApplicationBySlug,
    findApplicationById,
    findPendingApplications,
    updateApplicationStatus,
};
