import { AppError } from "../../utils/AppError";
import { couponService } from "./coupon.service";

const getCoupons = async (req, res) => {
  const { codes } = req.params;
  const code = codes.trim().toUpperCase();

  if (!code) {
    throw new AppError("Please enter a coupon code", 400);
  }

  const couponData = await couponService.getCoupons(code);
  res.status(200).json({
    success: true,
    code: couponData.code,
    discountPercentage: couponData.discount,
    message: "Coupon applied successfully",
  });
};
export const couponController = {
  getCoupons,
};
