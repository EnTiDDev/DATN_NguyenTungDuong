import { Request, Response, NextFunction } from 'express';
import { investmentService } from '../services/investment.service';
import { getPagination } from '../utils/pagination';
import { successResponse } from '../utils/apiResponse';

export const investmentController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await investmentService.list(req.user!.roles.includes('ADMIN') ? null : req.user!.id, { ...req.query, ...p }); return successResponse(res, 'Lấy danh sách khoản đầu tư thành công', result.items, result.meta); } catch (e) { return next(e); }
  },
  async detail(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy chi tiết khoản đầu tư thành công', await investmentService.detail(req.user!.roles.includes('ADMIN') ? null : req.user!.id, Number(req.params.id))); } catch (e) { return next(e); }
  },
  async create(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tạo khoản đầu tư thành công', await investmentService.create(req.user!.id, Number(req.body.productId), Number(req.body.amount)), null, 201); } catch (e) { return next(e); }
  },
  async calculate(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tính lợi nhuận thành công', await investmentService.calculate(Number(req.body.productId), Number(req.body.amount))); } catch (e) { return next(e); }
  },
  async complete(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Hoàn tất khoản đầu tư thành công', await investmentService.complete(Number(req.params.id))); } catch (e) { return next(e); }
  }
};
