import { brandRepository } from "./brand.repository";

const getAllBrands = async () => {
  const allbrands = await brandRepository.getAllBrands();
  return allbrands;
};

export const brandService = {
  getAllBrands,
};
