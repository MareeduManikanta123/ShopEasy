import {
    createNewInventory,
    getInventory,
    updateInventory,
} from "../services/inventory.service.js";

import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const inventory = await createNewInventory({
        productVariantId: req.validated.params.productVariantId,
        ...req.body,
        userId: req.user.id,
    });

    return successResponse(
        res,
        201,
        "Inventory created successfully",
        { inventory }
    );
};

const getOne = async (req, res) => {
    const inventory = await getInventory({
        productVariantId: req.validated.params.productVariantId,
        userId: req.user.id,
    });

    return successResponse(
        res,
        200,
        "Inventory fetched successfully",
        { inventory }
    );
};

const update = async (req, res) => {
    const inventory = await updateInventory({
        productVariantId: req.validated.params.productVariantId,
        ...req.body,
        userId: req.user.id,
    });

    return successResponse(
        res,
        200,
        "Inventory updated successfully",
        { inventory }
    );
};

export { create, getOne, update };