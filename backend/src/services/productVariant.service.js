import AppError from "../utils/AppError.js";

import {
    createVariant,
    findVariantBySku,
    findVariantsByProductId,
} from "../repositories/productVariant.repository.js";

import {
    findProductById,
} from "../repositories/product.repository.js";

const createNewVariant = async ({
    productId,
    sku,
    price,
    compareAtPrice,
    attributes,
    userId,
}) => {
    // 1. Check product
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    // 2. Check seller ownership
    // product.seller_id must belong to the logged-in seller
    const sellerResult = await import(
        "../repositories/seller.repository.js"
    );

    const seller = await sellerResult.findSellerByUserId(userId);

    if (!seller) {
        throw new AppError(
            "Seller profile not found",
            404,
            "SELLER_NOT_FOUND"
        );
    }

    if (product.seller_id !== seller.id.toString()) {
        throw new AppError(
            "You do not own this product",
            403,
            "PRODUCT_NOT_OWNED"
        );
    }

    // 3. Check duplicate SKU
    const existingVariant = await findVariantBySku(sku);

    if (existingVariant) {
        throw new AppError(
            "SKU already exists",
            409,
            "SKU_ALREADY_EXISTS"
        );
    }

    // 4. Validate compare price
    if (
        compareAtPrice !== undefined &&
        compareAtPrice !== null &&
        compareAtPrice < price
    ) {
        throw new AppError(
            "Compare-at price must be greater than or equal to price",
            400,
            "INVALID_COMPARE_PRICE"
        );
    }

    // 5. Create variant
    return createVariant({
        productId,
        sku,
        price,
        compareAtPrice,
        attributes,
    });
};

const getProductVariants = async (productId) => {
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    return findVariantsByProductId(productId);
};

export {
    createNewVariant,
    getProductVariants,
};