import bcrypt from "bcrypt";
import { authRepository } from "./auth.repository";

const signUp = async ({ name, email, password }) => {
  const saltRounds = 10;
  // check if the user exists with this email
  const trimmedEmail = email.trim().toLocaleLowerCase();
  const existingUser = await authRepository.findUser(trimmedEmail);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "email already registered",
    });
  }
  try {    
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return await authRepository.createUser(
      name,
      trimmedEmail,
      "user",
      hashedPassword,
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const authService = {
  signUp,
};
