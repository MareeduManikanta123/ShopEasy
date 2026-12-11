import jwt from "jsonwebtoken";
import env from "../config/env.js";

const generateAccessToken = (user) => {
    return jwt.sign(
        {
            userId: user.id,
            role: user.role,
        },
        env.jwt.accessSecret,
        {
            expiresIn: env.jwt.accessExpiresIn,
        }
    );
};

const generateRefreshToken = (user) => {
    return jwt.sign(
        {
            userId: user.id,
        },
        env.jwt.refreshSecret,
        {
            expiresIn: env.jwt.refreshExpiresIn,
        }
    );
};

const verifyAccessToken = (token) => {
    return jwt.verify(token, env.jwt.accessSecret);
};

const verifyRefreshToken = (token) => {
    return jwt.verify(token, env.jwt.refreshSecret);
};

export {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
};