import { Router } from "express";
import { orderController } from "./order.controller";
const router = Router();

//* /api/v1/orders
router.post('/', orderController.setUserOrder);
router.get('/:userId', orderController.getUserOrder);

export const orderRoute = router
