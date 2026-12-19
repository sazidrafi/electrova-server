import { orderService } from "./order.service";
const setUserOrder = async (req, res) => {
  const {
    userId,
    customer,
    paymentMethod,
    couponCode,
    subtotal,
    discount,
    total,
  } = req.body;
  const orderId = await orderService.setUserOrder(
    userId,
    customer,
    paymentMethod,
    couponCode,
    subtotal,
    discount,
    total,
  );

  return res.status(201).json({
    success: true,
    message: "Order Placed Successfully",
    data: orderId,
  });
};

const getUserOrder = async (req, res) => {
  const { userId } = req.params;
  const orders = await orderService.getUserOrder(userId);

  res.status(200).json({
    success: true,
    message: "Get order successfully",
    data: orders,
  });
};

export const orderController = {
  setUserOrder,
  getUserOrder,
};
