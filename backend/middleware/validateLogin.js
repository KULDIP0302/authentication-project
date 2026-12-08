// middleware to validate user login data

export const validateLogin = (req, res, next) => {
  //extract email and password from the request body
  const { email, password } = req.body ?? {};

  //check whether both fields contain string values
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "email and password are required",
    });
  }
  //check if any required field is empty
  if (!email.trim() || !password) {
    return res.status(400).json({
      message: "email and password are required",
    });
  }

  //define the email validation pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      message: "invalid email address",
    });
  }

  //check bcrypt's maximum password size
  if (Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      message: "invalid password length",
    });
  }
  //normalize the email address
  req.body.email = email.trim().toLocaleLowerCase();

  next();
};
