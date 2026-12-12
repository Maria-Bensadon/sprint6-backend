import { Router } from 'express';
import { registrarController, loginController } from '../controllers/authController.js';

const authRouter = Router();

authRouter.post('/registro', registrarController);
authRouter.post('/login', loginController);

export default authRouter;