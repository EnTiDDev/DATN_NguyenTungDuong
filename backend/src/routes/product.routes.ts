import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { validate } from '../middlewares/validate.middleware';
import { productCreateValidator } from '../validators/product.validator';

export const productRoutes = Router();
productRoutes.get('/', productController.list);
productRoutes.get('/:id', productController.detail);
productRoutes.post('/', authMiddleware, requireRoles('ADMIN'), validate(productCreateValidator), productController.create);
productRoutes.put('/:id', authMiddleware, requireRoles('ADMIN'), productController.update);
productRoutes.delete('/:id', authMiddleware, requireRoles('ADMIN'), productController.remove);
