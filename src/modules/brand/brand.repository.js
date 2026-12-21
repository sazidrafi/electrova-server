import { collections } from "../../config/db";

const brandsCollection = collections.brands;

const getAllBrands = async () => {
  const brands = await brandsCollection().find().toArray();
  const activeBrands = brands.filter((brand) => brand.isActive);
  const sortedBrands = activeBrands.sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  return sortedBrands;
};

export const brandRepository = {
  getAllBrands,
};
