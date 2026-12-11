import { createNewSeller } from "../services/seller.service.js";
import { successResponse } from "../utils/apiResponse.js";

const create = async (req, res) => {
    const seller = await createNewSeller({
        userId: req.user.id,
        storeName: req.body.storeName,
        storeSlug: req.body.storeSlug,
    });

    return successResponse(
        res,
        201,
        "Seller created successfully",
        { seller }
    );
};

export {
    create,
};