// Import user model functions
import { findUserByEmail, createUser } from "../models/userModel.js";

// Import password hashing utility
import { hashPassword } from "../utils/passwordUtils.js";

// Handle user registration business logic
export const registerUser = async (name, email, password) => {
  // Check if the email is already registered
  const existingUser = findUserByEmail(email);

  // Throw an error if the user already exists
  if (existingUser) {
    const error = new Error("Email already registered");
    error.status = 409;
    throw error;
  }

  // Convert the original password into a secure hash
  const hashedPassword = await hashPassword(password);

  // Create and store the new user
  const user = createUser({
    name,
    email,
    password: hashedPassword,
  });

  // Prevent duplicate registration during concurrent requests
  if (!user) {
    const error = new Error("Email already registered");
    error.status = 409;
    throw error;
  }

  // Return user details without exposing the password
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};
