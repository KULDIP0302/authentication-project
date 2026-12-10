// Middleware to authorize users based on their roles
export const authorize = (...roles) => {
  // Return a middleware function
  return (req, res, next) => {
    // Check if the user is authenticated
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    // Check if the user's role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    // Pass the request to the next handler
    next();
  };
};
