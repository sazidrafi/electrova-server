import { MongoClient } from "mongodb";
import config from "./env";

const client = new MongoClient(config.connection_string);
let db;
export async function connectToMongoDB() {
  try {
    await client.connect();
    db = client.db("electro_db");
    console.log("You successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB connection failed ", error?.message);
    throw error;
  }
}

export const collections = {
  users: () => db.collection("users"),
  categories: () => db.collection("categories"),
  brands: () => db.collection("brands"),
  products: () => db.collection("products"),
  cart: () => db.collection("cart"),
  coupons: () => db.collection("coupons"),
  orders: () => db.collection("orders"),
};