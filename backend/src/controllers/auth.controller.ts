import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { successResponse } from '../utils/apiResponse';

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Đăng ký thành công', await authService.register(req.body), null, 201); } catch (e) { return next(e); }
  },
  async login(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Đăng nhập thành công', await authService.login(req.body.email, req.body.password)); } catch (e) { return next(e); }
  },
  async refreshToken(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Cấp lại access token thành công', await authService.refreshToken(req.body.refreshToken)); } catch (e) { return next(e); }
  },
  async logout(req: Request, res: Response, next: NextFunction) {
    try { await authService.logout(req.body.refreshToken); return successResponse(res, 'Đăng xuất thành công'); } catch (e) { return next(e); }
  },
  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Yêu cầu quên mật khẩu đã được xử lý', await authService.forgotPassword(req.body.email)); } catch (e) { return next(e); }
  },
  async verifyOtp(req: Request, res: Response, next: NextFunction) {
    try { await authService.verifyOtp(req.body.email, req.body.otp); return successResponse(res, 'OTP hợp lệ'); } catch (e) { return next(e); }
  },
  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try { await authService.resetPassword(req.body.email, req.body.otp, req.body.password); return successResponse(res, 'Đặt lại mật khẩu thành công'); } catch (e) { return next(e); }
  },
  async enable2fa(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Bật xác thực hai lớp thành công', await authService.enable2fa(req.user!.id)); } catch (e) { return next(e); }
  },
  async verify2fa(req: Request, res: Response, next: NextFunction) {
    try { await authService.verify2fa(req.user!.id, req.body.token); return successResponse(res, 'Xác thực 2FA thành công'); } catch (e) { return next(e); }
  }
};
