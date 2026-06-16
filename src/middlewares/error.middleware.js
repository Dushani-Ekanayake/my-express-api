export const errorHandler = (err, req, res, next) => {
  // Always log exceptions to console output for developer debugging
  console.error(`[Global Error Interceptor]: ${err.stack || err.message}`);

  const statusCode = err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};
