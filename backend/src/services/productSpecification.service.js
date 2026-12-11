
import AppError from "../utils/AppError.js";

import {
    createProductSpecification,
    findProductSpecifications,
} from "../repositories/productSpecification.repository.js";

import {
    findProductById,
} from "../repositories/product.repository.js";

import {
    findSellerByUserId,
} from "../repositories/seller.repository.js";


const createNewProductSpecification = async ({
    productId,
    specificationName,
    specificationValue,
    displayOrder,
    userId,
}) => {
    // 1. Check whether the product exists
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    // 2. Check seller profile
    const seller = await findSellerByUserId(userId);

    if (!seller) {
        throw new AppError(
            "Seller profile not found",
            404,
            "SELLER_NOT_FOUND"
        );
    }

    // 3. Verify product ownership
    if (product.seller_id !== seller.id.toString()) {
        throw new AppError(
            "You do not own this product",
            403,
            "PRODUCT_NOT_OWNED"
        );
    }

    // 4. Create specification and handle duplicate names
    try {
        return await createProductSpecification({
            productId,
            specificationName,
            specificationValue,
            displayOrder,
        });
    } catch (error) {
        if (error.code === "23505") {
            throw new AppError(
                "This specification already exists for this product",
                409,
                "SPECIFICATION_ALREADY_EXISTS"
            );
        }

        throw error;
    }
};


const getProductSpecifications = async (productId) => {
    // 1. Check whether the product exists
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    // 2. Retrieve specifications
    return findProductSpecifications(productId);
};


export {
    createNewProductSpecification,
    getProductSpecifications,
};
