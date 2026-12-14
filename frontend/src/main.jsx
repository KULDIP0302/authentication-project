// Import React StrictMode
import { StrictMode } from "react";

// Import the React rendering function
import { createRoot } from "react-dom/client";

// Import the browser router
import { BrowserRouter } from "react-router-dom";

// Import global styles and the main component
import "./index.css";
import App from "./App.jsx";

// Render the application with routing support
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
