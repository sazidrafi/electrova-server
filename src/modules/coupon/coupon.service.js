import { collections } from "../../config/db";
import { AppError } from "../../utils/AppError";

const couponCollection = collections.coupons;

const getCoupons = async (code) => {
  const coupon = await couponCollection().findOne({
    code,
    isActive: true,
  });
  if (!coupon) {
    throw new AppError("Coupon not avaliable", 404);
  }

  const couponInfo = {
    code: coupon.code,
    discount: coupon.discountPercentage,
  };
  return couponInfo;
};
export const couponService = {
  getCoupons,
};
