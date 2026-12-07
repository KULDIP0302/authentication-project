import express from "express";

//import register controller
import { register } from "../controllers/authController.js";

//import the register validation middleware
import { validateRegister } from "../middleware/validateRegister.js";

//create an express router
const router = express.Router();

router.post("/register", validateRegister, register);

export default router;
