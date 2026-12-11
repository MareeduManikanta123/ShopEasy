import { Router } from "express";

import { getHealth } from "../../controllers/health.controller.js";

import authRouter from "./auth.routes.js";
import userRouter from "./user.routes.js";
import categoryRouter from "./category.routes.js";
import productRouter from "./product.routes.js";
import sellerApplicationRouter from "./sellerApplication.routes.js";

import adminSellerApplicationRouter
    from "./adminSellerApplication.routes.js";

import productVariantRouter from "./productVariant.routes.js";

import productImageRouter from "./productImage.routes.js";  

import productSpecificationRouter from "./productSpecification.routes.js";

import inventoryRouter from "./inventory.routes.js";

const router = Router();
router.use("/categories", categoryRouter);

router.get("/health", getHealth);

router.use("/auth", authRouter);

router.use("/users", userRouter);

router.use("/products", productRouter);

router.use("/sellers", sellerApplicationRouter);

router.use("/admin", adminSellerApplicationRouter);

router.use("/products", productVariantRouter);

router.use("/products", productImageRouter);

router.use("/products", productSpecificationRouter);

router.use("/inventory", inventoryRouter);


export default router;