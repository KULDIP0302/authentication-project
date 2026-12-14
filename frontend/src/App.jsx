// Import the navigation component
import Navbar from "./components/Navbar.jsx";

// Import application routes
import AppRoutes from "./routes/AppRoutes.jsx";

// Create the main application component
function App() {
  return (
    <div>
      <Navbar />

      <hr />

      <AppRoutes />
    </div>
  );
}

// Export the main component
export default App;
