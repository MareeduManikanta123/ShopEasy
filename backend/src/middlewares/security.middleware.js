import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import env from "../config/env.js";

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later.",
        error: {
            code: "RATE_LIMIT_EXCEEDED",
        },
    },
});

const securityMiddleware = [
    helmet(),

    cors({
        origin: env.frontendUrl,
        credentials: true,
    }),

    apiLimiter,
];

export default securityMiddleware;