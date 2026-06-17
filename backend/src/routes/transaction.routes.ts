import { Router } from 'express';
import { transactionController } from '../controllers/transaction.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const transactionRoutes = Router();
transactionRoutes.use(authMiddleware);
transactionRoutes.get('/', transactionController.list);
transactionRoutes.get('/:id', transactionController.detail);
