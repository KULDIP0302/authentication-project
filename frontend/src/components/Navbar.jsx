// Import the navigation component
import { Link } from "react-router-dom";

// Create the navigation bar
const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}

      <Link to="/register">Register</Link>
      {" | "}

      <Link to="/login">Login</Link>
      {" | "}

      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
};

// Export the navigation bar
export default Navbar;
