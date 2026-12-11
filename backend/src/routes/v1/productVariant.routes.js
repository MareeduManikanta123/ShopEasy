import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createVariantSchema,
    productIdSchema,
} from "../../validators/productVariant.validator.js";

import {
    create,
    getAll,
} from "../../controllers/productVariant.controller.js";

const router = Router();

// Get all variants of a product
router.get(
    "/:productId/variants",
    validate(productIdSchema),
    asyncHandler(getAll)
);

// Create variant
router.post(
    "/:productId/variants",
    authMiddleware,
    authorizeRoles("SELLER", "ADMIN"),
    validate(createVariantSchema),
    asyncHandler(create)
);

export default router;