import { collections } from "../../config/db";

const brandsCollection = collections.brands;

const getAllBrands = async () => {
  const allbrands = await brandsCollection().find().toArray();
  return allbrands;
};

export const brandService = {
  getAllBrands,
};
