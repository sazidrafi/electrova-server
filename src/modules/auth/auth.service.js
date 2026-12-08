import bcrypt from "bcrypt";
import { authRepository } from "./auth.repository";
import config from "../../config/env";

const signUp = async (req, res) => {
  const { name, email, role, password } = req.body;

  // check if the user exists with this email
  const existingUser = await authRepository.findUser(email);
  if (existingUser) {
    throw new Error("User already exists");
  }
  // hash the password
  const plainPassword = password;
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

  const result = await authRepository.createUser(
    name,
    email,
    role,
    hashedPassword,
  );

  return result;
};

export const authService = {
  signUp,
};
