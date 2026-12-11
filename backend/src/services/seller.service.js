import AppError from "../utils/AppError.js";

import {
    createSeller,
    findSellerByUserId,
    findSellerBySlug,
} from "../repositories/seller.repository.js";

const createNewSeller = async ({
    userId,
    storeName,
    storeSlug,
}) => {
    const existingSeller = await findSellerByUserId(userId);

    if (existingSeller) {
        throw new AppError(
            "User is already a seller",
            409,
            "SELLER_ALREADY_EXISTS"
        );
    }

    const existingSlug = await findSellerBySlug(storeSlug);

    if (existingSlug) {
        throw new AppError(
            "Store slug already exists",
            409,
            "STORE_SLUG_EXISTS"
        );
    }

    return createSeller({
        userId,
        storeName,
        storeSlug,
    });
};

export {
    createNewSeller,
};