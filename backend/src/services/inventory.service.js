import AppError from "../utils/AppError.js";

import {
    createInventory,
    findInventoryByVariantId,
    updateInventoryQuantity,
} from "../repositories/inventory.repository.js";

import {
    findVariantById,
} from "../repositories/productVariant.repository.js";

import {
    findProductById,
} from "../repositories/product.repository.js";

import {
    findSellerByUserId,
} from "../repositories/seller.repository.js";


const verifyVariantOwnership = async (productVariantId, userId) => {
    const variant = await findVariantById(productVariantId);

    if (!variant) {
        throw new AppError(
            "Product variant not found",
            404,
            "VARIANT_NOT_FOUND"
        );
    }

    const product = await findProductById(variant.product_id);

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

    return variant;
};


const createNewInventory = async ({
    productVariantId,
    quantity,
    lowStockThreshold,
    userId,
}) => {
    await verifyVariantOwnership(productVariantId, userId);

    const existingInventory = await findInventoryByVariantId(
        productVariantId
    );

    if (existingInventory) {
        throw new AppError(
            "Inventory already exists for this variant",
            409,
            "INVENTORY_ALREADY_EXISTS"
        );
    }

    return createInventory({
        productVariantId,
        quantity,
        lowStockThreshold,
    });
};


const getInventory = async ({ productVariantId, userId }) => {
    await verifyVariantOwnership(productVariantId, userId);

    const inventory = await findInventoryByVariantId(productVariantId);

    if (!inventory) {
        throw new AppError(
            "Inventory not found",
            404,
            "INVENTORY_NOT_FOUND"
        );
    }

    return inventory;
};


const updateInventory = async ({
    productVariantId,
    quantity,
    lowStockThreshold,
    userId,
}) => {
    await verifyVariantOwnership(productVariantId, userId);

    const existingInventory = await findInventoryByVariantId(
        productVariantId
    );

    if (!existingInventory) {
        throw new AppError(
            "Inventory not found",
            404,
            "INVENTORY_NOT_FOUND"
        );
    }

    if (quantity < Number(existingInventory.reserved_quantity)) {
        throw new AppError(
            "Quantity cannot be less than reserved stock",
            400,
            "QUANTITY_BELOW_RESERVED"
        );
    }

    return updateInventoryQuantity({
        productVariantId,
        quantity,
        lowStockThreshold,
    });
};


export {
    createNewInventory,
    getInventory,
    updateInventory,
};