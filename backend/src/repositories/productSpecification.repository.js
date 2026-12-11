import pool from "../config/database.js";

const createProductSpecification = async ({
    productId,
    specificationName,
    specificationValue,
    displayOrder,
}) => {
    const result = await pool.query(
        `
        INSERT INTO product_specifications (
            product_id,
            specification_name,
            specification_value,
            display_order
        )
        VALUES ($1, $2, $3, $4)
        RETURNING
            id,
            product_id,
            specification_name,
            specification_value,
            display_order,
            created_at,
            updated_at
        `,
        [
            productId,
            specificationName,
            specificationValue,
            displayOrder ?? 0,
        ]
    );

    return result.rows[0];
};

const findProductSpecificationById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            specification_name,
            specification_value,
            display_order,
            created_at,
            updated_at
        FROM product_specifications
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};

const findProductSpecifications = async (productId) => {
    const result = await pool.query(
        `
        SELECT
            id,
            product_id,
            specification_name,
            specification_value,
            display_order,
            created_at,
            updated_at
        FROM product_specifications
        WHERE product_id = $1
        ORDER BY display_order ASC, created_at ASC
        `,
        [productId]
    );

    return result.rows;
};

export {
    createProductSpecification,
    findProductSpecificationById,
    findProductSpecifications,
};  