// Import dotenv to load environment variables
import dotenv from "dotenv";

// Import JWT utility functions
import { generateToken, verifyToken } from "./utils/tokenUtilities.js";

// Load environment variables
dotenv.config();

// Generate a token using a dummy user ID
const token = generateToken("12345");

// Display the generated test token
console.log("Generated token:", token);

// Verify the token and extract its payload
const decoded = verifyToken(token);

// Display the decoded token information
console.log("Decoded token:", decoded);
