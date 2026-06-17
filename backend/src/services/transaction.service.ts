import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { buildMeta } from '../utils/pagination';

export const transactionService = {
  async list(userId: number | null, filters: any) {
    const where: Prisma.WalletTransactionWhereInput = {};
    if (userId) where.userId = userId;
    if (filters.type) where.type = filters.type;
    if (filters.status) where.status = filters.status;
    if (filters.search) where.code = { contains: filters.search };
    const [items, total] = await Promise.all([
      prisma.walletTransaction.findMany({ where, include: { user: true }, skip: filters.skip, take: filters.limit, orderBy: { createdAt: 'desc' } }),
      prisma.walletTransaction.count({ where })
    ]);
    return { items, meta: buildMeta(filters.page, filters.limit, total) };
  },
  async detail(userId: number | null, id: number) {
    const where: Prisma.WalletTransactionWhereInput = { id };
    if (userId) where.userId = userId;
    const item = await prisma.walletTransaction.findFirst({ where, include: { user: true } });
    if (!item) throw new AppError('Không tìm thấy giao dịch', 404);
    return item;
  }
};
