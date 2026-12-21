// modules/product/product.controller.js
import { productService } from "./product.service";

const getAllProducts = async (req, res) => {
  const products = await productService.getAllProducts();
  res.status(200).json({
    success: true,
    message: "Products retrieved successfully",
    data: products,
  });
};

const getProductById = async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  res.status(200).json({
    success: true,
    message: "Product retrieved successfully",
    data: product,
  });
};

const addToCart = async (req, res) => {
  const cart = await productService.addToCart(req.body);

  res.status(201).json({
    success: true,
    message: "Product added to cart successfully",
    cart,
  });
};

const getSearchedProduct = async (req, res) => {
  const searchedProduct = await productService.getSearchedProduct(
    req.params.value,
  );

  res.status(200).json({
    success: true,
    message: "Product found successfully",
    data: searchedProduct,
  });
};

export const productController = {
  getAllProducts,
  getProductById,
  addToCart,
  getSearchedProduct,
};
