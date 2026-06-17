import { Request, Response, NextFunction } from 'express';
import { adminService } from '../services/admin.service';
import { walletService } from '../services/wallet.service';
import { investmentService } from '../services/investment.service';
import { transactionService } from '../services/transaction.service';
import { getPagination } from '../utils/pagination';
import { successResponse } from '../utils/apiResponse';

export const adminController = {
  async dashboard(_req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy dashboard admin thành công', await adminService.dashboard()); } catch (e) { return next(e); }
  },
  async users(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await adminService.users(p.page, p.limit, p.skip, req.query.search as string); return successResponse(res, 'Lấy người dùng thành công', result.items, result.meta); } catch (e) { return next(e); }
  },
  async updateUserStatus(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Cập nhật trạng thái người dùng thành công', await adminService.updateUserStatus(Number(req.params.id), req.body.status)); } catch (e) { return next(e); }
  },
  async transactions(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await transactionService.list(null, { ...req.query, ...p }); return successResponse(res, 'Lấy giao dịch admin thành công', result.items, result.meta); } catch (e) { return next(e); }
  },
  async approveTransaction(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Duyệt giao dịch thành công', await walletService.approveTransaction(Number(req.params.id))); } catch (e) { return next(e); }
  },
  async rejectTransaction(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Từ chối giao dịch thành công', await walletService.rejectTransaction(Number(req.params.id))); } catch (e) { return next(e); }
  },
  async investments(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await investmentService.list(null, { ...req.query, ...p }); return successResponse(res, 'Lấy khoản đầu tư admin thành công', result.items, result.meta); } catch (e) { return next(e); }
  },
  async revenue(_req: Request, res: Response, next: NextFunction) {
    try { const data = await adminService.dashboard(); return successResponse(res, 'Báo cáo doanh thu thành công', data.revenueChart); } catch (e) { return next(e); }
  },
  async usersReport(_req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Báo cáo người dùng thành công', [3, 5, 8, 12, 18, 25, 34, 40, 48, 60, 75, 90]); } catch (e) { return next(e); }
  }
};
