import pool from "../config/database.js";

const createProduct = async ({
    sellerId,
    categoryId,
    name,
    slug,
    description,
    brand,
}) => {
    const result = await pool.query(
        `
        INSERT INTO products (
            seller_id,
            category_id,
            name,
            slug,
            description,
            brand
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING
            id,
            seller_id,
            category_id,
            name,
            slug,
            description,
            brand,
            is_active,
            created_at,
            updated_at
        `,
        [
            sellerId,
            categoryId,
            name,
            slug,
            description || null,
            brand || null,
        ]
    );

    return result.rows[0];
};

const findProductById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            seller_id,
            category_id,
            name,
            slug,
            description,
            brand,
            is_active,
            created_at,
            updated_at
        FROM products
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findProductBySlug = async (slug) => {
    const result = await pool.query(
        `
        SELECT
            id,
            seller_id,
            category_id,
            name,
            slug,
            description,
            brand,
            is_active,
            created_at,
            updated_at
        FROM products
        WHERE slug = $1
        `,
        [slug]
    );

    return result.rows[0] || null;
};

const findAllProducts = async () => {
    const result = await pool.query(
        `
        SELECT
            id,
            seller_id,
            category_id,
            name,
            slug,
            description,
            brand,
            is_active,
            created_at,
            updated_at
        FROM products
        WHERE is_active = TRUE
        ORDER BY created_at DESC
        `
    );

    return result.rows;
};

export {
    createProduct,
    findProductById,
    findProductBySlug,
    findAllProducts,
};