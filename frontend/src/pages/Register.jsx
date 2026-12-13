// Import required functions
import { useState } from "react";
import { registerApi } from "../api/authApi.js";

const Register = () => {
  // Store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Manage loading and response messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages and start loading
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Send registration data to the backend
      const response = await registerApi(formData);

      // Display the success message
      setSuccess(response.message);

      // Reset the form
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      // Display the error message
      setError(error.response?.data?.message || "Registration failed");
    } finally {
      // Stop loading
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          minLength={8}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        {error && <p>{error}</p>}
        {success && <p>{success}</p>}
      </form>
    </div>
  );
};

export default Register;
