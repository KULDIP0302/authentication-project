// Import the registration service
import { registerUser, loginUser } from "../services/authService.js";

// Handle user registration request
export const register = async (req, res, next) => {
  try {
    // Extract user details from the request body
    const { name, email, password } = req.body;

    // Call the registration service
    const user = await registerUser(name, email, password);

    // Send a successful response to the client
    res.status(201).json({
      message: "Registration successful",
      user,
    });
  } catch (error) {
    // Pass the error to the error-handling middleware
    next(error);
  }
};

// Handle the user login request
export const login = async (req, res, next) => {
  try {
    // Extract email and password from the request body
    const { email, password } = req.body;

    // Call the login service
    const result = await loginUser(email, password);

    // Send a successful response with token and user details
    res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    // Pass the error to the error-handling middleware
    next(error);
  }
};
