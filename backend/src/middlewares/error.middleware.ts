import { NextFunction, Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse';

export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(`Không tìm thấy API ${req.originalUrl}`, 404));
};

export const errorHandler = (err: Error | AppError, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = statusCode === 500 ? 'Lỗi máy chủ, vui lòng thử lại sau' : err.message;
  if (statusCode === 500) console.error(err);
  return errorResponse(res, message, statusCode);
};
