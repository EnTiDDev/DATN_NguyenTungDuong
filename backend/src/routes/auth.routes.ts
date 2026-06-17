import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { forgotPasswordValidator, loginValidator, registerValidator, resetPasswordValidator, verifyOtpValidator } from '../validators/auth.validator';

export const authRoutes = Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Đăng nhập hệ thống
 *     tags: [Auth]
 */
authRoutes.post('/register', validate(registerValidator), authController.register);
authRoutes.post('/login', validate(loginValidator), authController.login);
authRoutes.post('/refresh-token', authController.refreshToken);
authRoutes.post('/logout', authController.logout);
authRoutes.post('/forgot-password', validate(forgotPasswordValidator), authController.forgotPassword);
authRoutes.post('/verify-otp', validate(verifyOtpValidator), authController.verifyOtp);
authRoutes.post('/reset-password', validate(resetPasswordValidator), authController.resetPassword);
authRoutes.post('/enable-2fa', authMiddleware, authController.enable2fa);
authRoutes.post('/verify-2fa', authMiddleware, authController.verify2fa);
