import { Router } from "express";
import { couponController } from "./coupon.controller";
import { auth } from "../../middleware/auth";
import { USER_ROLE } from "../../utils/types";
const router = Router();

router.get("/verify/:codes", auth(USER_ROLE.user), couponController.getCoupons);

export const couponRoute = router;
