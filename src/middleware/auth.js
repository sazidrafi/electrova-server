import jwt from "jsonwebtoken";
import config from "../config/env";
import { collections } from "../config/db";

export const auth = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    res.status(401).json({
      success: false,
      message: "Unauthorized access!!!",
    });
  }

  const decode = jwt.verify(token, config.jwt_secret);

  const userCollection = collections.users;
  const id = decode._id;
  const user = await userCollection().findOne({ id });
  if (!user) {
    res.status(401).json({
      success: false,
      message: "User not found",
    });
  }
  next();
};
