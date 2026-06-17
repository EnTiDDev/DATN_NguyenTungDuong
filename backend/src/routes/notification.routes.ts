import { Router } from 'express';
import { notificationController } from '../controllers/notification.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const notificationRoutes = Router();
notificationRoutes.use(authMiddleware);
notificationRoutes.get('/', notificationController.list);
notificationRoutes.put('/read-all', notificationController.readAll);
notificationRoutes.put('/:id/read', notificationController.read);
notificationRoutes.delete('/:id', notificationController.remove);
