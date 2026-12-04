// Import bcrypt library for password hashing and verification
import bcrypt from "bcryptjs";

// Generate a secure hash of the user's password
export const hashPassword = async (password) => {
  // Hash the password using a cost factor of 10
  return await bcrypt.hash(password, 10);
};

// Compare the entered password with the stored hashed password
export const comparePassword = async (password, hashedPassword) => {
  // Return true if the password matches, otherwise return false
  return await bcrypt.compare(password, hashedPassword);
};
