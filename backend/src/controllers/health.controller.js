import { getHealthStatus } from "../services/health.service.js";
import { successResponse } from "../utils/apiResponse.js";
import AppError from "../utils/AppError.js";

const getHealth = (req, res) => {
    const healthStatus = getHealthStatus();

    if (!healthStatus) {
        throw new AppError(
            "Health status unavailable",
            503,
            "HEALTH_CHECK_FAILED"
        );
    }

    return successResponse(
        res,
        200,
        "ShopEasy API is healthy",
        healthStatus
    );
};

export { getHealth };