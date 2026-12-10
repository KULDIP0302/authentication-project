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
// Handle the authenticated user's profile request
export const getProfile = (req, res) => {
  // Send the authenticated user's information
  res.status(200).json({
    message: "Profile fetched successfully",
    user: req.user,
  });
};

// Handle the protected dashboard request
export const getDashboard = (req, res) => {
  // Send a personalized welcome message
  res.status(200).json({
    message: `Welcome to Dashboard, ${req.user.name}`,
    role: req.user.role,
  });
};

// Handle the admin dashboard request
export const adminDashboard = (req, res) => {
  // Send a successful response to the admin
  res.status(200).json({
    message: "Welcome to Admin Dashboard",
    user: req.user,
  });
};

// Handle the artist dashboard request
export const artistDashboard = (req, res) => {
  // Send a successful response to the artist
  res.status(200).json({
    message: "Welcome to Artist Dashboard",
    user: req.user,
  });
};
