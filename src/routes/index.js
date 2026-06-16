import { Router } from 'express';
import userRoutes from './user.routes.js';

const apiRouter = Router();

// Mount user feature modules under the /users path
apiRouter.use('/users', userRoutes);

export default apiRouter;
