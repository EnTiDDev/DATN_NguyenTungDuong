import { NextFunction, Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse';

export const requireRoles = (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => {
  const currentRoles = req.user?.roles ?? [];
  const allowed = roles.some(role => currentRoles.includes(role));
  if (!allowed) return errorResponse(res, 'Bạn không có quyền thực hiện thao tác này', 403);
  return next();
};
