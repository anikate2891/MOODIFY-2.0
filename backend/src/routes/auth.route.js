import {Router} from 'express';
import {login, register, me, logout, refresh} from '../controllers/auth.controller.js';
import { authValidate } from '../middlewares/auth.middleware.js';


const authRouter = Router();

authRouter.post('/login', login);
authRouter.post('/register', register);
authRouter.get('/me', authValidate, me);
authRouter.post('/logout', authValidate, logout);
authRouter.post('/refresh', refresh);

export default authRouter;
