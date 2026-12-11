import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createProductImageSchema,
    productIdSchema,
} from "../../validators/productImage.validator.js";

import {
    create,
    getAll,
} from "../../controllers/productImage.controller.js";


const router = Router();


router.get(
    "/:productId/images",
    validate(productIdSchema),
    asyncHandler(getAll)
);


router.post(
    "/:productId/images",
    authMiddleware,
    authorizeRoles("SELLER", "ADMIN"),
    validate(createProductImageSchema),
    asyncHandler(create)
);


export default router;