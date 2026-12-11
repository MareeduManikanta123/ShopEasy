import {
    createNewCategory,
    getCategories,
    getCategoryById,
} from "../services/category.service.js";

import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const category = await createNewCategory(req.body);

    return successResponse(
        res,
        201,
        "Category created successfully",
        { category }
    );
};

const getAll = async (req, res) => {
    const categories = await getCategories();

    return successResponse(
        res,
        200,
        "Categories fetched successfully",
        { categories }
    );
};

const getOne = async (req, res) => {
    const category = await getCategoryById(
        req.validated.params.id
    );

    return successResponse(
        res,
        200,
        "Category fetched successfully",
        { category }
    );
};

export {
    create,
    getAll,
    getOne,
};