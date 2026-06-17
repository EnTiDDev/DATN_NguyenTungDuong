import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/product.service';
import { getPagination } from '../utils/pagination';
import { successResponse } from '../utils/apiResponse';

export const productController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const p = getPagination(req);
      const result = await productService.list({ search: req.query.search as string, categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined, ...p, admin: req.user?.roles.includes('ADMIN') });
      return successResponse(res, 'Lấy danh sách sản phẩm thành công', { items: result.items, categories: result.categories }, result.meta);
    } catch (e) { return next(e); }
  },
  async detail(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Lấy chi tiết sản phẩm thành công', await productService.detail(Number(req.params.id))); } catch (e) { return next(e); }
  },
  async create(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Tạo sản phẩm thành công', await productService.create(req.body), null, 201); } catch (e) { return next(e); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Cập nhật sản phẩm thành công', await productService.update(Number(req.params.id), req.body)); } catch (e) { return next(e); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try { return successResponse(res, 'Xóa sản phẩm thành công', await productService.remove(Number(req.params.id))); } catch (e) { return next(e); }
  }
};
