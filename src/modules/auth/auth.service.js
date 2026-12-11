import bcrypt from "bcrypt";
import { authRepository } from "./auth.repository";
import { authValidation } from "./auth.validation";
import { AppError } from "../../utils/AppError";

const signUp = async (payload) => {
  const { name, email, password } = payload;
  // validate singup credentials
  const validate = authValidation.validateSignUpInfo(name, email, password);
  if (validate?.error) { 
    throw new AppError(validate.message, 400)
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

export const authService = {
  signUp,
};
