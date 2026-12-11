import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    sellerApplicationIdSchema,
} from "../../validators/adminSellerApplication.validator.js";

import {
    getPending,
    approve,
} from "../../controllers/adminSellerApplication.controller.js";

const router = Router();

router.get(
    "/seller-applications",
    authMiddleware,
    authorizeRoles("ADMIN"),
    asyncHandler(getPending)
);

router.post(
    "/seller-applications/:id/approve",
    authMiddleware,
    authorizeRoles("ADMIN"),
    validate(sellerApplicationIdSchema),
    asyncHandler(approve)
);

export default router;