import {
    createNewProductImage,
    getProductImages,
} from "../services/productImage.service.js";

import { successResponse } from "../utils/apiResponse.js";


const create = async (req, res) => {
    const image = await createNewProductImage({
        productId: req.validated.params.productId,
        ...req.body,
        userId: req.user.id,
    });

    return successResponse(
        res,
        201,
        "Product image created successfully",
        { image }
    );
};


const getAll = async (req, res) => {
    const images = await getProductImages(
        req.validated.params.productId
    );

    return successResponse(
        res,
        200,
        "Product images fetched successfully",
        { images }
    );
};


export {
    create,
    getAll,
};