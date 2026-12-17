import jwt from "jsonwebtoken";
import config from "../config/env";
import { collections } from "../config/db";

export const auth = (...roles) => {
  return async (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access!!!",
      });
    }

    const decode = jwt.verify(token, config.jwt_secret);

    const userCollection = collections.users;
    const id = decode._id;
    const user = await userCollection().findOne({ id });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (roles.length && !roles.includes(decode.role)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access!!!",
      });
    }

    next();
  };
};
