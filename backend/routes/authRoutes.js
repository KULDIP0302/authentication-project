// Import the Express library
import express from "express";

// Import authentication controllers
import {
  register,
  login,
  getProfile,
  getDashboard,
  adminDashboard,
  artistDashboard,
} from "../controllers/authController.js";

// Import validation middleware
import { validateRegister } from "../middleware/validateRegister.js";
import { validateLogin } from "../middleware/validateLogin.js";

// Import authentication middleware
import { authMiddleware } from "../middleware/authMiddleware.js";

// Import role authorization middleware
import { authorize } from "../middleware/roleMiddleware.js";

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

// Allow only admin users
router.get("/admin", authMiddleware, authorize("admin"), adminDashboard);

// Allow only artist users
router.get("/artist", authMiddleware, authorize("artist"), artistDashboard);

// Export the authentication router
export default router;
