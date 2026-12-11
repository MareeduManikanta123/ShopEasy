import {
    createNewVariant,
    getProductVariants,
} from "../services/productVariant.service.js";

import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const variant = await createNewVariant({
        productId: req.validated.params.productId,
        ...req.body,
        userId: req.user.id,
    });

    return successResponse(
        res,
        201,
        "Product variant created successfully",
        { variant }
    );
};

const getAll = async (req, res) => {
    const variants = await getProductVariants(
        req.validated.params.productId
    );

    return successResponse(
        res,
        200,
        "Product variants fetched successfully",
        { variants }
    );
};

export {
    create,
    getAll,
};