import { Router } from 'express';
import { investmentController } from '../controllers/investment.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { calculateProfitValidator, investmentCreateValidator } from '../validators/investment.validator';

export const investmentRoutes = Router();
investmentRoutes.use(authMiddleware);
investmentRoutes.get('/', investmentController.list);
investmentRoutes.get('/:id', investmentController.detail);
investmentRoutes.post('/', validate(investmentCreateValidator), investmentController.create);
investmentRoutes.post('/calculate-profit', validate(calculateProfitValidator), investmentController.calculate);
investmentRoutes.post('/:id/complete', investmentController.complete);
