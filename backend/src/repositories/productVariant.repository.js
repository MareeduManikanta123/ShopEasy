import pool from "../config/database.js";

const createVariant = async ({
    productId,
    sku,
    price,
    compareAtPrice,
    attributes,
}) => {
    const result = await pool.query(
        `
        INSERT INTO product_variants (
            product_id,
            sku,
            price,
            compare_at_price,
            attributes
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
            id,
            product_id,
            sku,
            price,
            compare_at_price,
            attributes,
            is_active,
            created_at,
            updated_at
        `,
        [
            productId,
            sku,
            price,
            compareAtPrice || null,
            attributes || {},
        ]
    );

    return result.rows[0];
};

const findVariantById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            sku,
            price,
            compare_at_price,
            attributes,
            is_active,
            created_at,
            updated_at
        FROM product_variants
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findVariantBySku = async (sku) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            sku,
            price,
            compare_at_price,
            attributes,
            is_active,
            created_at,
            updated_at
        FROM product_variants
        WHERE sku = $1
        `,
        [sku]
    );

    return result.rows[0] || null;
};

const findVariantsByProductId = async (productId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            sku,
            price,
            compare_at_price,
            attributes,
            is_active,
            created_at,
            updated_at
        FROM product_variants
        WHERE product_id = $1
        ORDER BY created_at ASC
        `,
        [productId]
    );

    return result.rows;
};

export {
    createVariant,
    findVariantById,
    findVariantBySku,
    findVariantsByProductId,
};