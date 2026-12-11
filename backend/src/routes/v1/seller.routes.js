import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createSellerSchema,
} from "../../validators/seller.validator.js";

import {
    create,
} from "../../controllers/seller.controller.js";

const router = Router();

router.post(
    "/",
    authMiddleware,
    authorizeRoles("SELLER", "ADMIN"),
    validate(createSellerSchema),
    asyncHandler(create)
);

export default router;