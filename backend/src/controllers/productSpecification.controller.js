import {
    createNewProductSpecification,
    getProductSpecifications,
} from "../services/productSpecification.service.js";

import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const specification = await createNewProductSpecification({
        productId: req.validated.params.productId,
        ...req.body,
        userId: req.user.id,
    });

    return successResponse(
        res,
        201,
        "Product specification created successfully",
        { specification }
    );
};

const getAll = async (req, res) => {
    const specifications = await getProductSpecifications(
        req.validated.params.productId
    );

    return successResponse(
        res,
        200,
        "Product specifications fetched successfully",
        { specifications }
    );
};

export {
    create,
    getAll,
};