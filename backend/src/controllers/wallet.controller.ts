import { Request, Response, NextFunction } from 'express';
import { walletService } from '../services/wallet.service';
import { getPagination } from '../utils/pagination';
import { successResponse } from '../utils/apiResponse';

export const walletController = {
  async summary(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy thông tin ví thành công', await walletService.summary(req.user!.id)); } catch (e) { return next(e); }
  },
  async deposit(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tạo yêu cầu nạp tiền thành công', await walletService.deposit(req.user!.id, Number(req.body.amount)), null, 201); } catch (e) { return next(e); }
  },
  async withdraw(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tạo yêu cầu rút tiền thành công', await walletService.withdraw(req.user!.id, Number(req.body.amount), req.body.bankName, req.body.bankAccount), null, 201); } catch (e) { return next(e); }
  },
  async transfer(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Chuyển tiền thành công', await walletService.transfer(req.user!.id, req.body.receiver, Number(req.body.amount), req.body.content), null, 201); } catch (e) { return next(e); }
  },
  async transactions(req: Request, res: Response, next: NextFunction) {
    try { const p = getPagination(req); const result = await walletService.transactions(req.user!.id, { ...req.query, ...p }); return successResponse(res, 'Lấy lịch sử ví thành công', result.items, result.meta); } catch (e) { return next(e); }
  }
};
