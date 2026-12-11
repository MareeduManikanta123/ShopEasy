import AppError from "../utils/AppError.js";
import { findUserById } from "../repositories/user.repository.js";
import { successResponse } from "../utils/apiResponse.js";

const getCurrentUser = async (req, res) => {
    const user = await findUserById(req.user.id);

    if (!user) {
        throw new AppError(
            "User not found",
            404,
            "USER_NOT_FOUND"
        );
    }

    return successResponse(
        res,
        200,
        "User fetched successfully",
        {
            user,
        }
    );
};

export {
    getCurrentUser,
};