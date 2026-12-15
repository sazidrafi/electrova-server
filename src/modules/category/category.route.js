import { Router } from 'express';
import { categoryController } from './category.controller';

const router = Router()

//* GET /api/v1/categories
router.get("/", categoryController.getAllCategories)

export const categoryRoute = router;