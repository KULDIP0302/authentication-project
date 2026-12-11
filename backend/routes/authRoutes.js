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
  refresh,
  logout,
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

// Public authentication routes
router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);

// Refresh the access token
router.post("/refresh", refresh);
// Logout the current user
router.post("/logout", logout);

// Protected user routes
router.get("/profile", authMiddleware, getProfile);
router.get("/dashboard", authMiddleware, getDashboard);

// Protected admin route
router.get("/admin", authMiddleware, authorize("admin"), adminDashboard);

// Protected artist route
router.get("/artist", authMiddleware, authorize("artist"), artistDashboard);

// Export the authentication router
export default router;
