import express from "express";
import cors from "cors";
import { authRoute } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import notFoundHandler from "./utils/notFoundHandler";
import { productRoute } from "./modules/product/product.route";
import { categoryRoute } from "./modules/category/category.route";
import { brandRoute } from "./modules/brand/brand.route";
import { cartRoute } from "./modules/cart/cart.route";
import { orderRoute } from "./modules/order/order.route";
import { couponRoute } from "./modules/coupon/coupon.route";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/auth", authRoute);

app.use("/api/v1/products", productRoute);

app.use("/api/v1/categories", categoryRoute);

app.use("/api/v1/brands", brandRoute);

app.use("/api/v1/cart", cartRoute);

app.use("/api/v1/orders", orderRoute);

app.use('/api/v1/coupons', couponRoute)
//   const { codes } = req.params;
//   const code = codes.trim().toUpperCase();
//   try {
//     if (!code) {
//       return res.status(400).json({
//         success: false,
//         coupon: null,
//         message: "Please enter a coupon code",
//       });
//     }

//     const coupon = await couponCollection().findOne({
//       code,
//       isActive: true,
//     });

//     if (!coupon) {
//       return res.status(404).json({
//         success: false,
//         coupon: null,
//         message: "Coupon not available",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       code: coupon.code,
//       discountPercentage: coupon.discountPercentage,
//       message: "Coupon applied successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       coupon: null,
//       message: "Something went wrong",
//     });
//   }
// });

app.use(notFoundHandler);

app.use(globalErrorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Md. Sazidul Islam",
  });
});
export default app;
