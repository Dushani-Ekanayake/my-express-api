import { Router } from 'express';
import { getUsers, registerUser } from '../controllers/user.controller.js';
import { validateRegistration } from '../middlewares/auth.middleware.js';

const router = Router();

// Route configuration mapping out specific middleware validations and controller logic
router.get('/', getUsers);
router.post('/register', validateRegistration, registerUser);

export default router;
