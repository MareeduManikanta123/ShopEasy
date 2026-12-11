import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
} from "../services/auth.service.js";

import { successResponse } from "../utils/apiResponse.js";

const register = async (req, res) => {
    const user = await registerUser(req.body);

    return successResponse(
        res,
        201,
        "User registered successfully",
        { user }
    );
};

const login = async (req, res) => {
    const result = await loginUser(
        req.body.email,
        req.body.password
    );

    return successResponse(
        res,
        200,
        "Login successful",
        result
    );
};

const refresh = async (req, res) => {
    const result = await refreshAccessToken(
        req.body.refreshToken
    );

    return successResponse(
        res,
        200,
        "Access token refreshed successfully",
        result
    );
};

const logout = async (req, res) => {
    await logoutUser(req.body.refreshToken);

    return successResponse(
        res,
        200,
        "Logout successful"
    );
};

export {
    register,
    login,
    refresh,
    logout,
};