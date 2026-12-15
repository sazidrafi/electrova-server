import { ObjectId } from "mongodb";
import { collections } from "../../config/db";
import { AppError } from "../../utils/AppError";

const cartCollection = collections.cart;

const getAllCartItems = async () => {
  const cartItems = await cartCollection().find().toArray();
  return cartItems;
};

const getUsersCartItems = async (id) => {
  if (!ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }
  const cartProduct = await cartCollection()
    .find({ userId: new ObjectId(id) })
    .toArray();
  return cartProduct;
};

export const cartService = {
  getAllCartItems,
  getUsersCartItems,
};
