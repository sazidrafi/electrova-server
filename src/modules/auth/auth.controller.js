import { authService } from "./auth.service";

const signUp = async (req, res) => {
  const result = await authService.signUp(req.body ?? {});

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
};

const signIn = async (req, res) => {
  const result = await authService.signIn(req.body ?? {});

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};

const check = () => {
  console.log("This is checked route");
};

export const authController = {
  signUp,
  signIn,
  check,
};
