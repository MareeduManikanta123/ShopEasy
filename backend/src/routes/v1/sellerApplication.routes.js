import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import validate from "../../middlewares/validate.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";

import {
    sellerApplicationSchema,
} from "../../validators/sellerApplication.validator.js";

import {
    apply,
} from "../../controllers/sellerApplication.controller.js";

const router = Router();

router.post(
    "/apply",
    authMiddleware,
    validate(sellerApplicationSchema),
    asyncHandler(apply)
);

export default router;