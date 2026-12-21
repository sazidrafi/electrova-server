import { collections } from "../../config/db";
import { ObjectId } from "mongodb";

const getAllProducts = async () => {
  const allproducts = await collections.products().find().toArray();
  const newestProductsFirst = allproducts.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
  return newestProductsFirst;
};

const getProductById = async (id) => {
  const product = await collections
    .products()
    .findOne({ _id: new ObjectId(id) });
  return product;
};

const findProduct = async (userId, productId) => {
  return await collections.cart().findOne({
    userId: new ObjectId(userId),
    productId: new ObjectId(productId),
  });
};

const insertProduct = async (filter, quantity, productName, productPrice) => {
  return await collections.cart().insertOne({
    ...filter,
    quantity,
    productName,
    productPrice,
    updatedAt: new Date(),
  });
};

const updatedProduct = async (filter, quantity) => {
  return await collections.cart().updateOne(filter, {
    $inc: { quantity },
    $set: { updatedAt: new Date() },
  });
};

export const productRepository = {
  getAllProducts,
  getProductById,
  findProduct,
  insertProduct,updatedProduct
};
