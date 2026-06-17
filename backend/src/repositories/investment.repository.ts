import { prisma } from '../config/database';

export const investmentRepository = {
  findById(id: number) {
    return prisma.investment.findUnique({ where: { id }, include: { product: true, profits: true } });
  }
};
