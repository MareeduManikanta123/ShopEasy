import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";

import {
    registerSchema,
    loginSchema,
    refreshSchema,
    logoutSchema,
} from "../../validators/auth.validator.js";

import {
    register,
    login,
    refresh,
    logout,
} from "../../controllers/auth.controller.js";

const router = Router();

router.post(
    "/register",
    validate(registerSchema),
    asyncHandler(register)
);

router.post(
    "/login",
    validate(loginSchema),
    asyncHandler(login)
);

router.post(
    "/refresh",
    validate(refreshSchema),
    asyncHandler(refresh)
);

router.post(
    "/logout",
    validate(logoutSchema),
    asyncHandler(logout)
);

export default router;