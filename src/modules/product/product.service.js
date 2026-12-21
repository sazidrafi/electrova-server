import { ObjectId } from "mongodb";
import { AppError } from "../../utils/AppError";
import { productRepository } from "./product.repository";
import { productValidation } from "./product.validation";

const getAllProducts = async (reqbody) => {
  const allProducts = await productRepository.getAllProducts();
  return allProducts;
};

const getProductById = async (id) => {
  const isValidId = productValidation.checkProductId(id);
  if (!isValidId) {
    throw new AppError("Invalid product id", 400);
  }
  const product = await productRepository.getProductById(id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  return product;
};

const addToCart = async (payload) => {
  const { userId, productId, productName, productPrice } = payload;
  const quantity = Number(payload.quantity);

  const filter = {
    userId: new ObjectId(userId),
    productId: new ObjectId(productId),
  };

  const existingProduct = await productRepository.findProduct(
    userId,
    productId,
  );

  if (!existingProduct) {
    return await productRepository.insertProduct(
      filter,
      quantity,
      productName,
      productPrice,
    );
  }

  return await productRepository.updatedProduct(filter, quantity);
};

const getSearchedProduct = async (value) => {
  const allProducts = await productRepository.getAllProducts();
  const searchProduct = value.trim().toLowerCase();
  const filteredProducts = allProducts.filter((product) =>
    product.title.toLowerCase().includes(searchProduct),
  );
  return filteredProducts;
};

export const productService = {
  getAllProducts,
  getProductById,
  addToCart,
  getSearchedProduct,
};
