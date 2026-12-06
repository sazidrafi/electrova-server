import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

//* POST /api/v1/auth/signup
router.post("/", authController.signUp)

export const authRoute = router;
