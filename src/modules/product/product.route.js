// modules/product/product.route.js
import { Router } from "express";
import { productController } from "./product.controller";

const router = Router();
//* /api/v1/products
// static route gulo age, dynamic (:id) route sob shesh e
router.get("/", productController.getAllProducts);
router.post("/cart", productController.addToCart);
router.get("/:id", productController.getProductById);
router.get("/search/:value", productController.getSearchedProduct);

export const productRoute = router;