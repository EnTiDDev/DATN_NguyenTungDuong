import { Request, Response, NextFunction } from 'express';
import { uploadService } from '../services/upload.service';
import { successResponse } from '../utils/apiResponse';

export const uploadController = {
  async avatar(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tải avatar mô phỏng thành công', { avatarUrl: uploadService.buildAvatarUrl(req.body.seed || 'Easy Invest') }); } catch (e) { return next(e); }
  }
};
