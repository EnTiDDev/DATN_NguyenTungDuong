import { Request, Response, NextFunction } from 'express';
import { transactionService } from '../services/transaction.service';
import { getPagination } from '../utils/pagination';
import { successResponse } from '../utils/apiResponse';

export const transactionController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await transactionService.list(req.user!.roles.includes('ADMIN') ? null : req.user!.id, { ...req.query, ...p }); return successResponse(res, 'Lấy giao dịch thành công', result.items, result.meta); } catch (e) { return next(e); }
  },
  async detail(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy chi tiết giao dịch thành công', await transactionService.detail(req.user!.roles.includes('ADMIN') ? null : req.user!.id, Number(req.params.id))); } catch (e) { return next(e); }
  }
};
