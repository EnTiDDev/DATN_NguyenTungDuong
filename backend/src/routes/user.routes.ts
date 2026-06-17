import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { fakeUploadMiddleware } from '../middlewares/upload.middleware';

export const userRoutes = Router();
userRoutes.use(authMiddleware);
userRoutes.get('/me', userController.me);
userRoutes.put('/me', userController.updateMe);
userRoutes.put('/change-password', userController.changePassword);
userRoutes.post('/avatar', fakeUploadMiddleware, userController.avatar);
