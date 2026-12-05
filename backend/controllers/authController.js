import { registerUser } from "../services/authService.js";

//handle user registration request
export const register = async (req, res, next) => {
  try {
    //extract user details from the reuest  body
    const { name, email, password } = req.body;

    //call the registeration service
    const user = await registerUser(name, email, password);

    //send a successful response to the client
    res.status(201).json({
      messsage: "registration successful",
      user,
    });
  } catch (error) {
    next(error);
  }
};
