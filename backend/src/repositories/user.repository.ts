import { prisma } from '../config/database';

export const userRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email }, include: { roles: { include: { role: true } }, wallet: true } });
  },
  findById(id: number) {
    return prisma.user.findUnique({ where: { id }, include: { roles: { include: { role: true } }, wallet: true } });
  },
  findByEmailOrPhone(value: string) {
    return prisma.user.findFirst({ where: { OR: [{ email: value }, { phone: value }] }, include: { wallet: true } });
  }
};
