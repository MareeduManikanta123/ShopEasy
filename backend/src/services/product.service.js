import AppError from "../utils/AppError.js";

import {
    createProduct,
    findProductById,
    findProductBySlug,
    findAllProducts,
} from "../repositories/product.repository.js";

import { findCategoryById } from "../repositories/category.repository.js";

import {
    findSellerByUserId,
} from "../repositories/seller.repository.js";

     
const createNewProduct = async ({
    userId,
    categoryId,
    name,
    slug,
    description,
    brand,
}) => {
    const seller = await findSellerByUserId(userId);

    if (!seller) {
        throw new AppError(
            "Seller profile not found",
            404,
            "SELLER_NOT_FOUND"
        );
    }

    if (!seller.is_active) {
        throw new AppError(
            "Seller account is inactive",
            403,
            "SELLER_INACTIVE"
        );
    }

    const existingProduct = await findProductBySlug(slug);

    if (existingProduct) {
        throw new AppError(
            "Product slug already exists",
            409,
            "PRODUCT_SLUG_EXISTS"
        );
    }

    const category = await findCategoryById(categoryId);

    if (!category) {
        throw new AppError(
            "Category not found",
            404,
            "CATEGORY_NOT_FOUND"
        );
    }

    return createProduct({
        sellerId: seller.id,
        categoryId,
        name,
        slug,
        description,
        brand,
    });
};

const getProducts = async () => {
    return findAllProducts();
};

const getProductById = async (id) => {
    const product = await findProductById(id);

    if (!product) {
        throw new AppError(
            "Product not found",
            404,
            "PRODUCT_NOT_FOUND"
        );
    }

    return product;
};

export {
    createNewProduct,
    getProducts,
    getProductById,
};