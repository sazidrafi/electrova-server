import { Router } from "express";
import { cartController } from "./cart.controller";

const router = Router();

//* /api/v1/cart
router.get("/", cartController.getAllCartItems);
router.get("/:id", cartController.getUsersCartItems);
router.patch("/:userid/:cartItemId", cartController.controlCartItems);

export const cartRoute = router;
