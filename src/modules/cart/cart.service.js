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

const controlCartItems = async (userid, cartItemId, action) => {
  if (action !== "increase" && action !== "decrease") {
    throw new AppError("Invalid action", 400);
  }
  // Validate ObjectIds
  if (!ObjectId.isValid(userid) || !ObjectId.isValid(cartItemId)) {
    throw new AppError("Invalid ID", 400);
  }
  // Find cart item
  const filter = {
    _id: new ObjectId(cartItemId),
    userId: new ObjectId(userid),
  };
  // Set quantity update condition
  if (action === "increase") {
    await cartCollection().updateOne(filter, {
      $inc: { quantity: 1 },
      $set: { updatedAt: new Date() },
    });
  } else {
    filter.quantity = { $gt: 1 };
    await cartCollection().updateOne(filter, {
      $inc: { quantity: -1 },
      $set: { updatedAt: new Date() },
    });
  }
  // Get updated cart item
  const updatedCart = await cartCollection().findOne({
    _id: new ObjectId(cartItemId),
    userId: new ObjectId(userid),
  });
  return updatedCart;
};

export const cartService = {
  getAllCartItems,
  getUsersCartItems,
  controlCartItems,
};
