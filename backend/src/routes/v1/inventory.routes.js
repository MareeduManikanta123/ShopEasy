import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createInventorySchema,
    updateInventorySchema,
    productVariantIdSchema,
} from "../../validators/inventory.validator.js";

import {
    create,
    getOne,
    update,
} from "../../controllers/inventory.controller.js";

const router = Router();

router.use(authMiddleware);
router.use(authorizeRoles("SELLER", "ADMIN"));

router.post(
    "/variants/:productVariantId",
    validate(createInventorySchema),
    asyncHandler(create)
);

router.get(
    "/variants/:productVariantId",
    validate(productVariantIdSchema),
    asyncHandler(getOne)
);

router.patch(
    "/variants/:productVariantId",
    validate(updateInventorySchema),
    asyncHandler(update)
);

export default router;