// Import the Express library
import express from "express";

// Import authentication controllers
import {
  register,
  login,
  getProfile,
  getDashboard,
} from "../controllers/authController.js";

// Import validation middleware
import { validateRegister } from "../middleware/validateRegister.js";
import { validateLogin } from "../middleware/validateLogin.js";

// Import JWT authentication middleware
import { authMiddleware } from "../middleware/authMiddleware.js";

// Create an Express router
const router = express.Router();

// Public registration route
router.post("/register", validateRegister, register);

// Public login route
router.post("/login", validateLogin, login);

// Protected profile route
router.get("/profile", authMiddleware, getProfile);

// Protected dashboard route
router.get("/dashboard", authMiddleware, getDashboard);

// Export the authentication router
export default router;
