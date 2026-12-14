// modules/product/product.service.js
import { ObjectId } from "mongodb";
import { collections } from "../../config/db";
import { AppError } from "../../utils/AppError";

const getAllProducts = async () => {
  return await collections.products().find().toArray();
};

const getProductById = async (id) => {
  if (!ObjectId.isValid(id)) {
    throw new AppError("Invalid product id", 400);
  }
  const product = await collections
    .products()
    .findOne({ _id: new ObjectId(id) });
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  return product;
};

const addToCart = async (payload) => {
  const { userId, quantity, productId, productName, productPrice } = payload;
  const filter = {
    userId: new ObjectId(userId),
    productId: new ObjectId(productId),
  };

  const existingProduct = await collections.cart().findOne(filter);

  if (!existingProduct) {
    return await collections.cart().insertOne({
      ...filter,
      quantity,
      productName,
      productPrice,
      updatedAt: new Date(),
    });
  }

  return await collections.cart().updateOne(filter, {
    $inc: { quantity: 1 },
    $set: { updatedAt: new Date() },
  });
};

export const productService = { getAllProducts, getProductById, addToCart };
