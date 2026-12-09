// Import the JWT verification utility
import { verifyToken } from "../utils/tokenUtils.js";

// Import the user model function
import { findUserById } from "../models/userModel.js";

// Middleware to authenticate the user
export const authMiddleware = (req, res, next) => {
  // Get the authorization header from the request
  const authorization = req.headers.authorization;

  // Check if the authorization header contains a Bearer token
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token is required",
    });
  }

  // Extract the token from the authorization header
  const token = authorization.split(" ")[1];

  let decoded;

  try {
    // Verify the token and get its payload
    decoded = verifyToken(token);
  } catch (error) {
    // Handle invalid or expired tokens
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  // Find the authenticated user
  const user = findUserById(decoded.id);

  // Check if the user still exists
  if (!user) {
    return res.status(401).json({
      message: "User not found",
    });
  }

  // Attach safe user details to the request object
  req.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  // Pass the request to the next handler
  next();
};
