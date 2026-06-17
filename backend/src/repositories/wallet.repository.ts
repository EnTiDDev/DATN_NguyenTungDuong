import { prisma } from '../config/database';

export const walletRepository = {
  findByUserId(userId: number) {
    return prisma.wallet.findUnique({ where: { userId } });
  },
  listTransactions(userId: number, skip = 0, take = 10) {
    return prisma.walletTransaction.findMany({ where: { userId }, skip, take, orderBy: { createdAt: 'desc' } });
  }
};
