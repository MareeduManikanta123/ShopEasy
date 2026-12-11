import AppError from "../utils/AppError.js";
import buildCategoryTree from "../utils/categoryTree.js";

import {
    createCategory,
    findCategoryById,
    findCategoryBySlug,
    findAllCategories,
} from "../repositories/category.repository.js";

const createNewCategory = async ({
    name,
    slug,
    parentId,
}) => {
    const existingCategory = await findCategoryBySlug(slug);

    if (existingCategory) {
        throw new AppError(
            "Category slug already exists",
            409,
            "CATEGORY_SLUG_EXISTS"
        );
    }

    if (parentId) {
        const parentCategory = await findCategoryById(parentId);

        if (!parentCategory) {
            throw new AppError(
                "Parent category not found",
                404,
                "PARENT_CATEGORY_NOT_FOUND"
            );
        }
    }

    return createCategory({
        name,
        slug,
        parentId,
    });
};

const getCategories = async () => {
    const categories = await findAllCategories();

    return buildCategoryTree(categories);
};

const getCategoryById = async (id) => {
    const category = await findCategoryById(id);

    if (!category) {
        throw new AppError(
            "Category not found",
            404,
            "CATEGORY_NOT_FOUND"
        );
    }

    return category;
};

export {
    createNewCategory,
    getCategories,
    getCategoryById,
};