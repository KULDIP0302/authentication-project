// Import the Express library
import express from "express";

// Import registration and login controllers
import { register, login } from "../controllers/authController.js";

// Import registration validation middleware
import { validateRegister } from "../middleware/validateRegister.js";

// Import login validation middleware
import { validateLogin } from "../middleware/validateLogin.js";

// Create an Express router
const router = express.Router();

// Define the registration endpoint
router.post("/register", validateRegister, register);

// Define the login endpoint
router.post("/login", validateLogin, login);

// Export the authentication router
export default router;
