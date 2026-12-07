//middlewarre to validate the register data

export const validateRegister = (req, res, next) => {
  //extract the data from the request body
  const { name, email, password } = req.body ?? {};

  //check if all the required fields are present
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({ message: "all fields are required " });
  }

  //check if any required field is empty
  if (!name.trim() || !email.trim() || !password.trim()) {
    return res.status(400).json({ message: "no field can be empty " });
  }
  //define the email validation pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //validate the email format

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ message: "invalid email adress" });
  }

  //check the minimum length of the password
  if (password.trim().length < 8) {
    return res
      .status(400)
      .json({ message: "password must be at least 8 characters" });
  }

  //check bcrypt maximum password size
  // Check the maximum password size supported by bcrypt
  if (Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      message: "Password is too long",
    });
  }
  //remove unnecessary space from the name
  req.body.name = name.trim();

  //normalize the email adress
  req.body.email = email.trim().toLocaleLowerCase();

  //pass the request to the next handler
  next();
};
