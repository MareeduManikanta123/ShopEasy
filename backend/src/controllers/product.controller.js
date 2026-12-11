import {
    createNewProduct,
    getProducts,
    getProductById,
} from "../services/product.service.js";

import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const product = await createNewProduct({
    ...req.body,
    userId: req.user.id,
    });

    return successResponse(
        res,
        201,
        "Product created successfully",
        { product }
    );
};

const getAll = async (req, res) => {
    const products = await getProducts();

    return successResponse(
        res,
        200,
        "Products fetched successfully",
        { products }
    );
};

const getOne = async (req, res) => {
    const product = await getProductById(
        req.validated.params.id
    );

    return successResponse(
        res,
        200,
        "Product fetched successfully",
        { product }
    );
};

export {
    create,
    getAll,
    getOne,
};