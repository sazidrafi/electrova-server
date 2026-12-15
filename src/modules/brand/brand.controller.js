import { brandService } from "./brand.service";

const getAllBrands = async (req, res) => {
    const brands =await brandService.getAllBrands();

    res.status(200).json({
    success: true,
    message: "Brands retrieved successfully",
    data: brands,
  });
};

export const brandController = {
  getAllBrands,
};
