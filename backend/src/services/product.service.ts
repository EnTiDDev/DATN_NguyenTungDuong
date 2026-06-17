import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { buildMeta } from '../utils/pagination';
import { productRepository } from '../repositories/product.repository';

export const productService = {
  async list(params: { search?: string; categoryId?: number; page: number; limit: number; skip: number; admin?: boolean }) {
    const where: Prisma.FinancialProductWhereInput = {
      status: params.admin ? undefined : 'ACTIVE',
      ...(params.categoryId ? { categoryId: params.categoryId } : {}),
      ...(params.search ? { OR: [{ name: { contains: params.search } }, { code: { contains: params.search } }] } : {})
    };
    const [items, total, categories] = await Promise.all([
      productRepository.findMany(where, params.skip, params.limit),
      productRepository.count(where),
      prisma.productCategory.findMany({ orderBy: { name: 'asc' } })
    ]);
    return { items, categories, meta: buildMeta(params.page, params.limit, total) };
  },
  async detail(id: number) {
    const product = await productRepository.findById(id);
    if (!product || product.status === 'DELETED') throw new AppError('Không tìm thấy sản phẩm', 404);
    return product;
  },
  create(data: any) {
    return prisma.financialProduct.create({ data, include: { category: true } });
  },
  async update(id: number, data: any) {
    await this.detail(id);
    return prisma.financialProduct.update({ where: { id }, data, include: { category: true } });
  },
  async remove(id: number) {
    await this.detail(id);
    return prisma.financialProduct.update({ where: { id }, data: { status: 'DELETED' } });
  }
};
