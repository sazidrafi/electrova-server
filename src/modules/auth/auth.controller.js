import { authService } from "./auth.service";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const signUp = async (req, res) => {
const { name, email, password } = req.body;
//validate name, email and password
  if (typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({
      message: "Name is required",
    });
  }
  if (
    typeof email !== "string" ||
    !EMAIL_REGEX.test(email.trim().toLocaleLowerCase())
  ) {
    return res.status(400).json({
      message: "Invalid Email Address",
    });
  }

  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters",
    });
  }

  try {
  const result = await authService.signUp({ name, email, password });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
  } catch (error) {
    
  }
};

export const authController = {
  signUp,
};
