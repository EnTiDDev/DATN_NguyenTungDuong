import { Router } from 'express';
import { adminController } from '../controllers/admin.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { productRoutes } from './product.routes';

export const adminRoutes = Router();
adminRoutes.use(authMiddleware, requireRoles('ADMIN'));
adminRoutes.get('/dashboard', adminController.dashboard);
adminRoutes.get('/users', adminController.users);
adminRoutes.put('/users/:id/status', adminController.updateUserStatus);
adminRoutes.get('/transactions', adminController.transactions);
adminRoutes.put('/transactions/:id/approve', adminController.approveTransaction);
adminRoutes.put('/transactions/:id/reject', adminController.rejectTransaction);
adminRoutes.get('/investments', adminController.investments);
adminRoutes.get('/reports/revenue', adminController.revenue);
adminRoutes.get('/reports/users', adminController.usersReport);
adminRoutes.use('/products', productRoutes);
