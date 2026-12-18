// modules/product/product.route.js
import { Router } from "express";
import { productController } from "./product.controller";
import { auth } from "../../middleware/auth";
import { USER_ROLE } from "../../utils/types";

const router = Router();
//* /api/v1/products
// static route gulo age, dynamic (:id) route sob shesh e
router.get("/", productController.getAllProducts);
router.post("/cart", productController.addToCart);
router.get("/:id", productController.getProductById);

export const productRoute = router;