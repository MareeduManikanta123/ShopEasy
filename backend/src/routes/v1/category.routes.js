import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
    createCategorySchema,
    categoryIdSchema,
} from "../../validators/category.validator.js";

import {
    create,
    getAll,
    getOne,
} from "../../controllers/category.controller.js";

const router = Router();

router.get(
    "/",
    asyncHandler(getAll)
);

router.get(
    "/:id",
    validate(categoryIdSchema),
    asyncHandler(getOne)
);

router.post(
    "/",
    authMiddleware,
    authorizeRoles("ADMIN"),
    validate(createCategorySchema),
    asyncHandler(create)
);

export default router;