import { ObjectId } from "mongodb";
import { collections } from "../../config/db";
import { AppError } from "../../utils/AppError";

const cartCollection = collections.cart;
const ordersCollection = collections.orders;
const setUserOrder = async (
  userId,
  customer,
  paymentMethod,
  couponCode,
  subtotal,
  discount,
  total,
) => {
  const cartItems = await cartCollection()
    .find({ userId: new ObjectId(userId) })
    .toArray();
  if (cartItems.length === 0) {
    throw new AppError("Your cart is empty", 400);
  }

  const order = await ordersCollection().insertOne({
    userId: new ObjectId(userId),
    customer,
    paymentMethod,
    items: cartItems,
    subtotal,
    couponCode: couponCode || null,
    discount,
    total,
    status: "pending",
    createdAt: new Date(),
  });
  await cartCollection().deleteMany({ userId: new ObjectId(userId) });

  return order.insertedId;
};

const getUserOrder = async (userId) => {
  const orders = await ordersCollection()
    .find({ userId: new ObjectId(userId) })
    .sort({ createdAt: -1 })
    .toArray();
  return orders;
};

export const orderService = {
  setUserOrder,
  getUserOrder,
};
