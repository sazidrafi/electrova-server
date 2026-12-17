import { cartService } from "./cart.service";

const getAllCartItems = async (req, res) => {
  const cartItems = await cartService.getAllCartItems();

  res.status(200).json({
    success: true,
    message: "Cart retrieved successfully",
    data: cartItems,
  });
};

const getUsersCartItems = async (req, res) => {
  const { id } = req.params;
  const cartItems = await cartService.getUsersCartItems(id);

  res.status(200).json({
    success: true,
    message: "Cart retrieved successfully",
    data: cartItems,
  });
};

const controlCartItems = async (req, res) => {
  const { userid, cartItemId } = req.params;
  const { action } = req.body;
  const cartItems = await cartService.controlCartItems(
    userid,
    cartItemId,
    action,
  );

  res.status(200).json({
    success: true,
    message: "Cart updated successfully",
    data: cartItems,
  });
};

export const cartController = {
  getAllCartItems,
  getUsersCartItems,
  controlCartItems,
};
