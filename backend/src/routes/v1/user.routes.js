import { Router } from "express";

import asyncHandler from "../../utils/asyncHandler.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { getCurrentUser } from "../../controllers/user.controller.js";
import authorizeRoles from "../../middlewares/role.middleware.js";
const router = Router();

router.get(
    "/me",
    authMiddleware,
    asyncHandler(getCurrentUser)
);

router.get(
    "/admin-test",
    authMiddleware,
    authorizeRoles("ADMIN"),
    asyncHandler(async (req, res) => {
        return res.json({
            success: true,
            message: "Admin access granted",
        });
    })
);
export default router;