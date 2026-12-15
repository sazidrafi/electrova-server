import { collections } from "../../config/db";
import { AppError } from "../../utils/AppError";

const categoriesCollection = collections.categories;

const getAllCategories = async () => {
  const allCategories = await categoriesCollection().find().toArray();
  return allCategories;
};

export const categoryService = {
  getAllCategories,
};
