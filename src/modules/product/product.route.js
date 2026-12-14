// modules/product/product.route.js
import express from "express";
import { productController } from "./product.controller";

const router = express.Router();
//* /api/v1/products
// static route gulo age, dynamic (:id) route sob shesh e
router.post("/cart", productController.addToCart);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

export const productRoute = router;