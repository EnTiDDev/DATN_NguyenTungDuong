import { Request, Response, NextFunction } from 'express';
import { notificationService } from '../services/notification.service';
import { successResponse } from '../utils/apiResponse';

export const notificationController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy thông báo thành công', await notificationService.list(req.user!.id)); } catch (e) { return next(e); }
  },
  async read(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Đánh dấu đã đọc thành công', await notificationService.markRead(req.user!.id, Number(req.params.id))); } catch (e) { return next(e); }
  },
  async readAll(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Đã đọc tất cả thông báo', await notificationService.markAllRead(req.user!.id)); } catch (e) { return next(e); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Xóa thông báo thành công', await notificationService.remove(req.user!.id, Number(req.params.id))); } catch (e) { return next(e); }
  }
};
