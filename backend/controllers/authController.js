// Import the registration service
import { registerUser, loginUser } from "../services/authService.js";
// Import refresh token service functions
import {
  issueRefreshToken,
  rotateRefreshToken,
  revokeRefreshToken,
} from "../services/refreshTokenService.js";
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
// Handle user login
export const login = async (req, res, next) => {
  try {
    // Extract login credentials
    const { email, password } = req.body;

    // Authenticate the user
    const result = await loginUser(email, password);

    // Set the refresh token expiration time
    const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;

    // Generate and store the refresh token
    const refreshToken = issueRefreshToken(result.user.id, expiresAt);

    // Store the refresh token in an HttpOnly cookie
    setRefreshTokenCookie(res, refreshToken, expiresAt);

    // Prevent caching of authentication responses
    res.set("Cache-Control", "no-store");

    // Send the access token and user information
    res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    // Forward errors to the error middleware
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
// Set the refresh token in an HttpOnly cookie
const setRefreshTokenCookie = (res, token, expiresAt) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(expiresAt),
    path: "/api/auth",
  });
};
// Handle the refresh token request
export const refresh = (req, res, next) => {
  try {
    // Read the refresh token from cookies
    const refreshToken = req.cookies.refreshToken;

    // Validate the refresh token
    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token is required",
      });
    }

    // Rotate the refresh token and generate a new access token
    const result = rotateRefreshToken(refreshToken);

    // Replace the old refresh token cookie
    setRefreshTokenCookie(res, result.refreshToken, result.expiresAt);

    // Prevent caching of authentication responses
    res.set("Cache-Control", "no-store");

    // Send the new access token
    res.status(200).json({
      message: "Token refreshed successfully",
      token: result.accessToken,
    });
  } catch (error) {
    // Forward errors to the error middleware
    next(error);
  }
};
// Handle user logout
export const logout = (req, res, next) => {
  try {
    // Read the refresh token from cookies
    const refreshToken = req.cookies.refreshToken;

    // Revoke the refresh token if it exists
    if (refreshToken) {
      revokeRefreshToken(refreshToken);
    }

    // Clear the refresh token cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth",
    });

    // Prevent caching of authentication responses
    res.set("Cache-Control", "no-store");

    // Send a successful logout response
    res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    // Forward errors to the error middleware
    next(error);
  }
};
