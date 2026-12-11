import AppError from "../utils/AppError.js";

import {
    createProductImage,
    setPrimaryProductImage,
    findProductImages,
} from "../repositories/productImage.repository.js";

import {
    findProductById,
} from "../repositories/product.repository.js";

import {
    findSellerByUserId,
} from "../repositories/seller.repository.js";


const createNewProductImage = async ({
    productId,
    imageUrl,
    altText,
    displayOrder,
    isPrimary,
    userId,
}) => {
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    const seller = await findSellerByUserId(userId);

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

    if (isPrimary === true) {
        return setPrimaryProductImage({
            productId,
            imageUrl,
            altText,
            displayOrder,
        });
    }

    return createProductImage({
        productId,
        imageUrl,
        altText,
        displayOrder,
        isPrimary: false,
    });
};


const getProductImages = async (productId) => {
    const product = await findProductById(productId);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    return findProductImages(productId);
};


export {
    createNewProductImage,
    getProductImages,
};