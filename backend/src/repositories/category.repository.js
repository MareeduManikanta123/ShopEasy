import pool from "../config/database.js";

const createCategory = async ({
    name,
    slug,
    parentId = null,
}) => {
    const result = await pool.query(
        `
        INSERT INTO categories (
            name,
            slug,
            parent_id
        )
        VALUES ($1, $2, $3)
        RETURNING
            id,
            name,
            slug,
            parent_id,
            is_active,
            created_at,
            updated_at
        `,
        [name, slug, parentId]
    );

    return result.rows[0];
};

const findCategoryById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            name,
            slug,
            parent_id,
            is_active,
            created_at,
            updated_at
        FROM categories
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findCategoryBySlug = async (slug) => {
    const result = await pool.query(
        `
        SELECT
            id,
            name,
            slug,
            parent_id,
            is_active,
            created_at,
            updated_at
        FROM categories
        WHERE slug = $1
        `,
        [slug]
    );

    return result.rows[0] || null;
};

const findAllCategories = async () => {
    const result = await pool.query(
        `
        SELECT
            id,
            name,
            slug,
            parent_id,
            is_active,
            created_at,
            updated_at
        FROM categories
        ORDER BY name ASC
        `
    );

    return result.rows;
};

export {
    createCategory,
    findCategoryById,
    findCategoryBySlug,
    findAllCategories,
};