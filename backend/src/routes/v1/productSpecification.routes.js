import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createProductSpecificationSchema,
    productIdSchema,
} from "../../validators/productSpecification.validator.js";

import {
    create,
    getAll,
} from "../../controllers/productSpecification.controller.js";

const router = Router();

router.get(
    "/:productId/specifications",
    validate(productIdSchema),
    asyncHandler(getAll)
);

router.post(
    "/:productId/specifications",
    authMiddleware,
    authorizeRoles("SELLER", "ADMIN"),
    validate(createProductSpecificationSchema),
    asyncHandler(create)
);

export default router;