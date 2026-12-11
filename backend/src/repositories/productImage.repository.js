
import pool from "../config/database.js";

const createProductImage = async ({
    productId,
    imageUrl,
    altText,
    displayOrder,
    isPrimary,
}) => {
    const result = await pool.query(
        `
        INSERT INTO product_images (
            product_id,
            image_url,
            alt_text,
            display_order,
            is_primary
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
            id,
            product_id,
            image_url,
            alt_text,
            display_order,
            is_primary,
            created_at
        `,
        [
            productId,
            imageUrl,
            altText || null,
            displayOrder ?? 0,
            isPrimary ?? false,
        ]
    );

    return result.rows[0];
};

const findProductImageById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            image_url,
            alt_text,
            display_order,
            is_primary,
            created_at
        FROM product_images
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findProductImages = async (productId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            image_url,
            alt_text,
            display_order,
            is_primary,
            created_at
        FROM product_images
        WHERE product_id = $1
        ORDER BY display_order ASC, created_at ASC
        `,
        [productId]
    );

    return result.rows;
};

const setPrimaryProductImage = async ({
    productId,
    imageUrl,
    altText,
    displayOrder,
}) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock the product to serialize primary-image changes.
        const productResult = await client.query(
            `
            SELECT id
            FROM products
            WHERE id = $1
            FOR UPDATE
            `,
            [productId]
        );

        if (productResult.rowCount === 0) {
            const error = new Error("Product not found");
            error.code = "PRODUCT_NOT_FOUND";
            throw error;
        }

        // Remove primary status from the existing image.
        await client.query(
            `
            UPDATE product_images
            SET is_primary = FALSE
            WHERE product_id = $1
              AND is_primary = TRUE
            `,
            [productId]
        );

        // Insert the new primary image.
        const result = await client.query(
            `
            INSERT INTO product_images (
                product_id,
                image_url,
                alt_text,
                display_order,
                is_primary
            )
            VALUES ($1, $2, $3, $4, TRUE)
            RETURNING
                id,
                product_id,
                image_url,
                alt_text,
                display_order,
                is_primary,
                created_at
            `,
            [
                productId,
                imageUrl,
                altText || null,
                displayOrder ?? 0,
            ]
        );

        await client.query("COMMIT");

        return result.rows[0];
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};

export {
    createProductImage,
    findProductImageById,
    findProductImages,
    setPrimaryProductImage,
};
