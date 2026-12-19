import { Router } from "express";
import { couponController } from "./coupon.controller";
const router = Router();

router.get('/verify/:codes',couponController.getCoupons)

export const couponRoute = router;
