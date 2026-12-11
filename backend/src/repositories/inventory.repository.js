import pool from "../config/database.js";

const createInventory = async ({
    productVariantId,
    quantity = 0,
    lowStockThreshold = 5,
}) => {
    const result = await pool.query(
        `
        INSERT INTO inventory (
            product_variant_id,
            quantity,
            low_stock_threshold
        )
        VALUES ($1, $2, $3)
        RETURNING
            id,
            product_variant_id,
            quantity,
            reserved_quantity,
            low_stock_threshold,
            updated_at
        `,
        [
            productVariantId,
            quantity,
            lowStockThreshold,
        ]
    );

    return result.rows[0];
};

const findInventoryByVariantId = async (productVariantId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_variant_id,
            quantity,
            reserved_quantity,
            low_stock_threshold,
            updated_at
        FROM inventory
        WHERE product_variant_id = $1
        `,
        [productVariantId]
    );

    return result.rows[0] || null;
};

const updateInventoryQuantity = async ({
    productVariantId,
    quantity,
    lowStockThreshold,
}) => {
    const result = await pool.query(
        `
        UPDATE inventory
        SET
            quantity = $2,
            low_stock_threshold = $3,
            updated_at = NOW()
        WHERE product_variant_id = $1
        RETURNING
            id,
            product_variant_id,
            quantity,
            reserved_quantity,
            low_stock_threshold,
            updated_at
        `,
        [
            productVariantId,
            quantity,
            lowStockThreshold,
        ]
    );

    return result.rows[0] || null;
};

export {
    createInventory,
    findInventoryByVariantId,
    updateInventoryQuantity,
};