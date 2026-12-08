import { authService } from "./auth.service";

const signUp = async (req, res) => {
  const result = await authService.signUp(req, res);

  res.status(200).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
};

export const authController = {
  signUp,
};
