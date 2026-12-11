import AppError from "../utils/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";

const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return next(
            new AppError(
                "Authentication required",
                401,
                "AUTHENTICATION_REQUIRED"
            )
        );
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
        return next(
            new AppError(
                "Invalid authorization format",
                401,
                "INVALID_AUTHORIZATION"
            )
        );
    }

    try {
        const decoded = verifyAccessToken(token);

        req.user = {
            id: decoded.userId,
            role: decoded.role,
        };

        next();
    } catch (error) {
        console.error("JWT ERROR:", error.name, error.message);

        return next(
            new AppError(
                "Invalid or expired access token",
                401,
                "INVALID_ACCESS_TOKEN"
            )
        );
    }
};

export default authMiddleware;