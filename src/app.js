import express from "express";
import { ObjectId } from "mongodb";
import cors from "cors";
import { collections } from "./config/db";
import { authRoute } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import notFoundHandler from "./utils/notFoundHandler";

const app = express();
app.use(express.json());
app.use(cors());

const categoriesCollection = collections.categories;
const brandsCollection = collections.brands;
const productsCollection = collections.products;
const cartCollection = collections.cart;
const couponCollection = collections.coupons;
const ordersCollection = collections.orders;

app.use("/api/v1/auth", authRoute);

app.get("/categories", async (req, res) => {
  const allCategories = await categoriesCollection().find().toArray();
  res.json(allCategories);
});

app.get("/brands", async (req, res) => {
  const allbrands = await brandsCollection().find().toArray();
  res.json(allbrands);
});

app.get("/products", async (req, res) => {
  const allProducts = await productsCollection().find().toArray();
  res.json(allProducts);
});

app.get("/products/:id", async (req, res) => {
  const id = req.params.id;
  const product = await productsCollection()
    .find({ _id: new ObjectId(id) })
    .toArray();
  res.json(product);
});

app.post("/products/cart", async (req, res) => {
  try {
    const { userId, quantity, productId, productName, productPrice } = req.body;

    const existingProduct = await cartCollection().findOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
    });

    let cart;

    if (!existingProduct) {
      cart = await cartCollection().insertOne({
        userId: new ObjectId(userId),
        productId: new ObjectId(productId),
        quantity,
        productName,
        productPrice,
        updatedAt: new Date(),
      });
    } else {
      cart = await cartCollection().updateOne(
        { userId: new ObjectId(userId), productId: new ObjectId(productId) },
        { $inc: { quantity: 1 }, $set: { updatedAt: new Date() } },
      );
    }
    res.status(201).json({
      success: true,
      message: "Product added to cart successfully",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.get("/cart", async (req, res) => {
  const cartItems = await cartCollection().find().toArray();
  res.json(cartItems);
});

app.get("/cart/:id", async (req, res) => {
  const id = req.params.id;
  const cartProduct = await cartCollection()
    .find({ userId: new ObjectId(id) })
    .toArray();

  // console.log(cartProduct);
  res.json(cartProduct);
});

app.patch("/cart/:userid/:cartItemId", async (req, res) => {
  try {
    const { userid, cartItemId } = req.params;
    const { action } = req.body;

    if (action !== "increase" && action !== "decrease") {
      return res.status(400).json({ message: "Invalid action" });
    }

    // Validate ObjectIds
    if (!ObjectId.isValid(userid) || !ObjectId.isValid(cartItemId)) {
      return res.status(400).json({ message: "Invalid ID" });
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

    if (!updatedCart) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Cart updated successfully",
      quantity: updatedCart.quantity,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update cart",
    });
  }
});

app.get("/cart/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate user ID
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const cartProduct = await cartCollection()
      .find({ userId: new ObjectId(id) })
      .toArray();

    res.status(200).json({
      success: true,
      cart: cartProduct,
    });
  } catch (error) {
    console.error("Error fetching cart:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch cart",
    });
  }
});

app.get("/coupons/verify/:codes", async (req, res) => {
  const { codes } = req.params;
  const code = codes.trim().toUpperCase();
  try {
    if (!code) {
      return res.status(400).json({
        success: false,
        coupon: null,
        message: "Please enter a coupon code",
      });
    }

    const coupon = await couponCollection().findOne({
      code,
      isActive: true,
    });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        coupon: null,
        message: "Coupon not available",
      });
    }

    res.status(200).json({
      success: true,
      code: coupon.code,
      discountPercentage: coupon.discountPercentage,
      message: "Coupon applied successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      coupon: null,
      message: "Something went wrong",
    });
  }
});

app.post("/orders", async (req, res) => {
  try {
    const {
      userId,
      customer,
      paymentMethod,
      couponCode,
      subtotal,
      discount,
      total,
    } = req.body;

    const cartItems = await cartCollection()
      .find({ userId: new ObjectId(userId) })
      .toArray();

    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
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

    //* 5. Empty the user's cart
    await cartCollection().deleteMany({ userId: new ObjectId(userId) });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: order.insertedId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.get("/orders/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await ordersCollection()
      .find({ userId: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.use(notFoundHandler)

app.use(globalErrorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Md. Sazidul Islam",
  });
});
export default app;
