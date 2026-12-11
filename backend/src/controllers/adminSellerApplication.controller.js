import {
    getPendingApplications,
    approveSellerApplication,
} from "../services/sellerApplication.service.js";

import { successResponse } from "../utils/apiResponse.js";

const getPending = async (req, res) => {
    const applications = await getPendingApplications();

    return successResponse(
        res,
        200,
        "Pending seller applications fetched successfully",
        { applications }
    );
};

const approve = async (req, res) => {
    const application = await approveSellerApplication({
        applicationId: req.validated.params.id,
        adminUserId: req.user.id,
    });

    return successResponse(
        res,
        200,
        "Seller application approved successfully",
        { application }
    );
};

export {
    getPending,
    approve,
};