import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { errorResponse } from '../utils/apiResponse';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return errorResponse(res, 'Bạn cần đăng nhập để sử dụng chức năng này', 401);
  }
  try {
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as { id: number; email: string; roles: string[] };
    req.user = { id: payload.id, email: payload.email, roles: payload.roles ?? [] };
    return next();
  } catch {
    return errorResponse(res, 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ', 401);
  }
};
