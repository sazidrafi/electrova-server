const signUp = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Sign Up successfull",
    data: req.body,
  });
};

export const authController = {
  signUp,
};
