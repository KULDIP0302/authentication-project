// Import the built-in UUID generator
import { randomUUID } from "crypto";

// Create a temporary array to store users
const users = [];

// Find a user by email
export const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

// Find a user by unique ID
export const findUserById = (id) => {
  return users.find((user) => user.id === id);
};

// Create a new user
export const createUser = (data) => {
  // Check if the email is already registered
  if (findUserByEmail(data.email)) {
    return null;
  }

  // Create a new user object
  const newUser = {
    id: randomUUID(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: "user",
  };

  // Store the new user in the array
  users.push(newUser);

  // Return the newly created user
  return newUser;
};

// Update the role of an existing user
export const updateUserRole = (id, role) => {
  // Define the allowed user roles
  const allowedRoles = ["user", "admin", "artist"];

  // Validate the requested role
  if (!allowedRoles.includes(role)) {
    throw new Error("Invalid user role");
  }

  // Find the user by ID
  const user = findUserById(id);

  // Check if the user exists
  if (!user) {
    throw new Error("User not found");
  }

  // Update the user's role
  user.role = role;

  // Return the updated user
  return user;
};
