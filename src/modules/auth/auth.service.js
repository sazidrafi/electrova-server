import bcrypt from "bcrypt";
import { authRepository } from "./auth.repository";
import { authValidation } from "./auth.validation";
import { AppError } from "../../utils/AppError";
import jwt from "jsonwebtoken";
import config from "../../config/env";

const signUp = async (payload) => {
  const { name, email, password } = payload;
  // validate singup credentials
  const validate = authValidation.validateSignUpInfo(name, email, password);
  if (validate?.error) {
    throw new AppError(validate.message, 400);
  }
  const saltRounds = 10;
  // check if the user exists with this email
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedName = name.trim();
  const existingUser = await authRepository.isUserExists(trimmedEmail);
  if (existingUser) {
    throw new AppError("email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return await authRepository.createUser(
    trimmedName,
    trimmedEmail,
    "user",
    hashedPassword,
  );
};

const signIn = async (payload) => {
  const { email, password } = payload;
  const validate = authValidation.validateSignInInfo(email, password);
  if (validate?.error) {
    throw new AppError(validate.message, 400);
  }
  // check if user exists
  // check if password matches
  // if passes all then generate JWT token

  const trimmedEmail = email.trim().toLowerCase();
  const getuser = await authRepository.findUser(trimmedEmail);
  if (!getuser) {
    throw new AppError("Invalid Email or Password", 401);
  }
  const role = getuser.role;
  const id = getuser._id;
  const hashedPassword = getuser.hashedPassword;
  const matchedPassword = await bcrypt.compare(password, hashedPassword);
  if (!matchedPassword) {
    throw new AppError("Invalid Email or Password", 401);
  }

  const jwtpayload = {
    id,
    role,
  };

  const jwttoken = jwt.sign(jwtpayload, config.jwt_secret, {
    expiresIn: config.jwt_expires_in,
  });

  const user = await authRepository.findUser(trimmedEmail);
  const sendUser = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
  return { token: jwttoken, user: sendUser };
};

export const authService = {
  signUp,
  signIn,
};
