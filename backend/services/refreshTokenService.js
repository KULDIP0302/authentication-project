// Import refresh token utilities
import {
  generateRefreshToken,
  hashRefreshToken,
} from "../utils/refreshTokenUtils.js";

// Import refresh token model functions
import {
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
} from "../models/refreshTokenModel.js";

// Import the user model function
import { findUserById } from "../models/userModel.js";

// Import the access token utility
import { generateToken } from "../utils/tokenUtilities.js";

// Define refresh token validity
const REFRESH_TOKEN_EXPIRY = 7 * 24 * 60 * 60 * 1000;

// Create and store a new refresh token
export const issueRefreshToken = (
  userId,
  expiresAt = Date.now() + REFRESH_TOKEN_EXPIRY,
) => {
  // Generate a secure refresh token
  const refreshToken = generateRefreshToken();

  // Hash the refresh token
  const tokenHash = hashRefreshToken(refreshToken);

  // Store the hashed token and user details
  saveRefreshToken(tokenHash, userId, expiresAt);

  // Return the original refresh token
  return refreshToken;
};

// Validate and rotate a refresh token
export const rotateRefreshToken = (refreshToken) => {
  // Validate the token format
  if (
    typeof refreshToken !== "string" ||
    !/^[a-f0-9]{64}$/.test(refreshToken)
  ) {
    const error = new Error("Invalid refresh token");
    error.status = 401;
    throw error;
  }

  // Hash the received refresh token
  const tokenHash = hashRefreshToken(refreshToken);

  // Find the stored refresh token
  const storedToken = findRefreshToken(tokenHash);

  // Check if the token exists
  if (!storedToken) {
    const error = new Error("Invalid refresh token");
    error.status = 401;
    throw error;
  }

  // Check if the token has expired
  if (storedToken.expiresAt <= Date.now()) {
    // Delete the expired token
    deleteRefreshToken(tokenHash);

    const error = new Error("Refresh token expired");
    error.status = 401;
    throw error;
  }

  // Find the associated user
  const user = findUserById(storedToken.userId);

  // Check if the user still exists
  if (!user) {
    deleteRefreshToken(tokenHash);

    const error = new Error("User not found");
    error.status = 401;
    throw error;
  }

  // Generate a new access token
  const accessToken = generateToken(user.id);

  // Generate a new refresh token with the original expiry
  const newRefreshToken = issueRefreshToken(user.id, storedToken.expiresAt);

  // Delete the old refresh token
  deleteRefreshToken(tokenHash);

  // Return new tokens and the original session expiry
  return {
    accessToken,
    refreshToken: newRefreshToken,
    expiresAt: storedToken.expiresAt,
  };
};
// Revoke an existing refresh token
export const revokeRefreshToken = (refreshToken) => {
  // Check if the refresh token is valid
  if (
    typeof refreshToken !== "string" ||
    !/^[a-f0-9]{64}$/.test(refreshToken)
  ) {
    return false;
  }

  // Convert the refresh token into a hash
  const tokenHash = hashRefreshToken(refreshToken);

  // Delete the stored refresh token
  return deleteRefreshToken(tokenHash);
};
