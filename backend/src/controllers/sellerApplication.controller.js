import { applyAsSeller } from "../services/sellerApplication.service.js";
import { successResponse } from "../utils/apiResponse.js";

const apply = async (req, res) => {
    const application = await applyAsSeller({
        userId: req.user.id,
        storeName: req.body.storeName,
        storeSlug: req.body.storeSlug,
    });

    return successResponse(
        res,
        201,
        "Seller application submitted successfully",
        { application }
    );
};

export {
    apply,
};