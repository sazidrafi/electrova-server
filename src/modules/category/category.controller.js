import { categoryService } from "./category.service";

const getAllCategories = async (req, res) => {
    const categories = await categoryService.getAllCategories()

    res.status(200).json({
    success: true,
    message: "Categories retrieved successfully",
    data: categories,
  });
};

export const categoryController = {
  getAllCategories,
};
