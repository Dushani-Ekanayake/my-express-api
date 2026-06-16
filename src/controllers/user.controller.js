import * as userService from '../services/user.service.js';

export const getUsers = (req, res, next) => {
  try {
    const users = userService.getAllUsers();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error); // Securely hand off unexpected application errors to the middleware pipeline
  }
};

export const registerUser = (req, res, next) => {
  try {
    const { name, email } = req.body;
    
    // Hand execution to service layer for deep calculations or logic matching
    const newUser = userService.createUser({ name, email });
    
    res.status(201).json({ success: true, data: newUser });
  } catch (error) {
    next(error);
  }
};
