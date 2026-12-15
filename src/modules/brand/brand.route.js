import { Router } from "express";
import { brandController } from "./brand.controller";

const router = Router();

//* GET /api/v1/brands

router.get("/", brandController.getAllBrands);

export const brandRoute = router;
