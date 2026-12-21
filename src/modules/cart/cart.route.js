import { Router } from "express";
import { cartController } from "./cart.controller";
import { auth } from "../../middleware/auth";
import { USER_ROLE } from "../../utils/types";

const router = Router();

//* /api/v1/cart
router.get("/", cartController.getAllCartItems);
router.get("/:id", auth(USER_ROLE.user), cartController.getUsersCartItems);
router.patch(
  "/:userid/:cartItemId",
  auth(USER_ROLE.user),
  cartController.controlCartItems,
);

export const cartRoute = router;
