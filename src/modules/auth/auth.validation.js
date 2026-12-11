const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateSignUpInfo = (name, email, password ) => {
    if (typeof name !== "string" || name.trim().length === 0) {
    return {
      error: true,
      message: "Name is required",
    };
  }
  if (
    typeof email !== "string" ||
    !EMAIL_REGEX.test(email.trim().toLocaleLowerCase())
  ) {
    return {
      error: true,
      message: "Invalid Email Address",
    };
  }

  if (typeof password !== "string" || password.length < 6) {
    return {
      error: true,
      message: "Password must be at least 6 characters",
    };
  }
};

export const authValidation = {
  validateSignUpInfo,
};
