import { Router } from "express";
import { orderController } from "./order.controller";
import { auth } from "../../middleware/auth";
import { USER_ROLE } from "../../utils/types";
const router = Router();

//* /api/v1/orders
router.post("/", auth(USER_ROLE.user), orderController.setUserOrder);
router.get("/:userId", auth(USER_ROLE.user), orderController.getUserOrder); //protected route

export const orderRoute = router;
