import { prisma } from '../config/database';

export const transactionRepository = {
  findById(id: number) {
    return prisma.walletTransaction.findUnique({ where: { id }, include: { user: true } });
  }
};
