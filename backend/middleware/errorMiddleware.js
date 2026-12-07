// Middleware to handle application errors
export const errorHandler = (err, req, res, next) => {
  // Log the error message in the terminal
  console.error(err.message);

  // Forward the error if the response has already started
  if (res.headersSent) {
    return next(err);
  }

  // Get the error status or use 500 as the default status
  const status = err.status || 500;

  // Send a safe error response to the client
  res.status(status).json({
    message: status >= 500 ? "Internal Server Error" : err.message,
  });
};
