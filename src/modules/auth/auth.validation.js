const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateSignUpInfo = (name, email, password) => {
  if (typeof name !== "string" || name.trim().length === 0) {
    return {
      error: true,
      message: "Name is required",
    };
  }
  if (
    typeof email !== "string" ||
    !EMAIL_REGEX.test(email.trim().toLowerCase())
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

const validateSignInInfo = (email, password) => {
  if (
    typeof email !== "string" ||
    email.trim().length === 0 ||
    !EMAIL_REGEX.test(email.trim().toLowerCase())
  ) {
    return {
      error: true,
      message: "Invalid Email Address",
    };
  }

  if (typeof password !== "string" || password.length === 0) {
    return {
      error: true,
      message: "Valid Password is required",
    };
  }
};

export const authValidation = {
  validateSignUpInfo,
  validateSignInInfo,
};
