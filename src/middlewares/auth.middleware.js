export const validateRegistration = (req, res, next) => {
  const { name, email } = req.body;

  // Intercept the request to assert all body criteria are valid
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Bad Request: 'name' and 'email' fields are required to register."
    });
  }

  // Conditions met, pass execution on to the controller layer
  next();
};
