import { Router } from "express";
import { productController } from "../controllers/ProductController.js";

const router = Router();
router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.post("/", productController.createProduct);

export default router;