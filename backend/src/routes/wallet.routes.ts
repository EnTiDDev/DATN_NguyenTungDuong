import { Router } from 'express';
import { walletController } from '../controllers/wallet.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { depositValidator, transferValidator, withdrawValidator } from '../validators/wallet.validator';

export const walletRoutes = Router();
walletRoutes.use(authMiddleware);
walletRoutes.get('/', walletController.summary);
walletRoutes.post('/deposit', validate(depositValidator), walletController.deposit);
walletRoutes.post('/withdraw', validate(withdrawValidator), walletController.withdraw);
walletRoutes.post('/transfer', validate(transferValidator), walletController.transfer);
walletRoutes.get('/transactions', walletController.transactions);
