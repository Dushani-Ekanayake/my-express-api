import usersDatabase from '../models/user.model.js';

export const getAllUsers = () => {
  return usersDatabase;
};

export const createUser = (userData) => {
  // Business logic step (e.g. formatting inputs, calculating dynamic IDs)
  const newUser = {
    id: usersDatabase.length + 1,
    name: userData.name,
    email: userData.email
  };
  
  usersDatabase.push(newUser);
  return newUser;
};