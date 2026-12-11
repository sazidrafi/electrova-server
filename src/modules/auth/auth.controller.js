import { authService } from "./auth.service";

const signUp = async (req, res) => {
    const result = await authService.signUp(req.body ?? {});

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
};

export const authController = {
  signUp,
};
