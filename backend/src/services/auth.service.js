import AppError from "../utils/AppError.js";

import {
    findUserByEmail,
    createUser,
    findUserById,
} from "../repositories/user.repository.js";

import {
    hashPassword,
    comparePassword,
} from "../utils/password.js";

import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
} from "../utils/jwt.js";

import {
    createRefreshToken,
    findRefreshToken,
    revokeRefreshToken,
} from "../repositories/refreshToken.repository.js";

import hashToken from "../utils/token.js";


const registerUser = async ({
    firstName,
    lastName,
    email,
    password,
    phone,
}) => {
    const normalizedEmail = email.toLowerCase();

    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
        throw new AppError(
            "Email is already registered",
            409,
            "EMAIL_ALREADY_EXISTS"
        );
    }

    const passwordHash = await hashPassword(password);

    const user = await createUser({
        firstName,
        lastName,
        email: normalizedEmail,
        passwordHash,
        phone,
    });

    return user;
};


const loginUser = async (email, password) => {
    const normalizedEmail = email.toLowerCase();

    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
        throw new AppError(
            "Invalid email or password",
            401,
            "INVALID_CREDENTIALS"
        );
    }

    if (!user.is_active) {
        throw new AppError(
            "Account is inactive",
            403,
            "ACCOUNT_INACTIVE"
        );
    }

    const passwordValid = await comparePassword(
        password,
        user.password_hash
    );

    if (!passwordValid) {
        throw new AppError(
            "Invalid email or password",
            401,
            "INVALID_CREDENTIALS"
        );
    }

    // Generate access token
    const accessToken = generateAccessToken(user);

    // Generate refresh token
    const refreshToken = generateRefreshToken(user);

    // Decode refresh token to get expiration time
    const decoded = verifyRefreshToken(refreshToken);

    const expiresAt = new Date(decoded.exp * 1000);

    // Store hashed refresh token in database
    await createRefreshToken({
        userId: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt,
    });

    return {
        user: {
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            is_active: user.is_active,
        },
        accessToken,
        refreshToken,
    };
};


const refreshAccessToken = async (refreshToken) => {
    let decoded;

    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch {
        throw new AppError(
            "Invalid or expired refresh token",
            401,
            "INVALID_REFRESH_TOKEN"
        );
    }

    const tokenHash = hashToken(refreshToken);

    const storedToken = await findRefreshToken(tokenHash);

    if (!storedToken || storedToken.revoked_at) {
        throw new AppError(
            "Refresh token is invalid or revoked",
            401,
            "REFRESH_TOKEN_REVOKED"
        );
    }

    if (new Date(storedToken.expires_at) <= new Date()) {
        throw new AppError(
            "Refresh token has expired",
            401,
            "REFRESH_TOKEN_EXPIRED"
        );
    }

    const user = await findUserById(decoded.userId);

    if (!user || !user.is_active) {
        throw new AppError(
            "User is not available",
            401,
            "USER_NOT_AVAILABLE"
        );
    }

    const accessToken = generateAccessToken(user);

    return {
        accessToken,
    };
};


const logoutUser = async (refreshToken) => {
    const tokenHash = hashToken(refreshToken);

    await revokeRefreshToken(tokenHash);
};


export {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
};