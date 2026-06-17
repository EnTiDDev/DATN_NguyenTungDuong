import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';

export const productRepository = {
  findMany(where: Prisma.FinancialProductWhereInput, skip = 0, take = 10) {
    return prisma.financialProduct.findMany({ where, include: { category: true }, skip, take, orderBy: { createdAt: 'desc' } });
  },
  count(where: Prisma.FinancialProductWhereInput) {
    return prisma.financialProduct.count({ where });
  },
  findById(id: number) {
    return prisma.financialProduct.findUnique({ where: { id }, include: { category: true } });
  }
};
