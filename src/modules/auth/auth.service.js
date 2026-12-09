import bcrypt from "bcrypt";
import { authRepository } from "./auth.repository";

const signUp = async (req, res) => {
  const { name, email, role, password } = req.body;
  try {
    // check if the user exists with this email
    const existingUser = await authRepository.findUser(email);
    if (existingUser) {
      console.log("existingUser ",existingUser);
      throw new Error("User already exists"); 
    }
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
  } catch (error) {
    res.status(409).json({
      success: false,
      message: "email already registered",
    });
  }
};

export const authService = {
  signUp,
};
