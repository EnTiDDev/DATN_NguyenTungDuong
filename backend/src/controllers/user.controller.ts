import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/user.service';
import { successResponse } from '../utils/apiResponse';

export const userController = {
  async me(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy hồ sơ thành công', await userService.me(req.user!.id)); } catch (e) { return next(e); }
  },
  async updateMe(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Cập nhật hồ sơ thành công', await userService.updateMe(req.user!.id, req.body)); } catch (e) { return next(e); }
  },
  async changePassword(req: Request, res: Response, next: NextFunction) {
    try { await userService.changePassword(req.user!.id, req.body.oldPassword, req.body.newPassword); return successResponse(res, 'Đổi mật khẩu thành công'); } catch (e) { return next(e); }
  },
  async avatar(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Cập nhật avatar thành công', await userService.updateMe(req.user!.id, { avatarUrl: req.body.avatarUrl })); } catch (e) { return next(e); }
  }
};
