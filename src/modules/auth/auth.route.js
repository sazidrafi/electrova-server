import { Router } from "express";
import { authController } from "./auth.controller";
import { auth } from "../../middleware/auth";

const router = Router();

//* POST /api/v1/auth
router.post("/signup", authController.signUp);
router.post("/login", authController.signIn);

export const authRoute = router;
