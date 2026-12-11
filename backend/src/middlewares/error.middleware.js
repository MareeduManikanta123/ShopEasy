import env from "../config/env.js";

const errorMiddleware = (err, req, res, next) => {
    console.error("❌ ERROR:", err);

    const statusCode = err.statusCode || 500;

    const message =
        err.isOperational || env.nodeEnv === "development"
            ? err.message
            : "Something went wrong on the server";

    return res.status(statusCode).json({
        success: false,
        message,
        error: {
            code: err.code || "INTERNAL_SERVER_ERROR",
        },
    });
};

export default errorMiddleware;