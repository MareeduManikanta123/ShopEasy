import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createProductSchema,
    productIdSchema,
} from "../../validators/product.validator.js";

import {
    create,
    getAll,
    getOne,
} from "../../controllers/product.controller.js";

const router = Router();

router.get(
    "/",
    asyncHandler(getAll)
);

router.get(
    "/:id",
    validate(productIdSchema),
    asyncHandler(getOne)
);

router.post(
    "/",
    authMiddleware,
    authorizeRoles("SELLER", "ADMIN"),
    validate(createProductSchema),
    asyncHandler(create)
);

export default router;