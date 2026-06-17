import { prisma } from '../config/database';
import { buildMeta } from '../utils/pagination';
import { asNumber } from '../utils/money';

export const adminService = {
  async dashboard() {
    const [totalUsers, totalProducts, totalTransactions, deposits, withdraws, investments, profits, recentTransactions, topProducts] = await Promise.all([
      prisma.user.count(),
      prisma.financialProduct.count({ where: { status: { not: 'DELETED' } } }),
      prisma.walletTransaction.count(),
      prisma.walletTransaction.findMany({ where: { type: 'DEPOSIT', status: 'SUCCESS' } }),
      prisma.walletTransaction.findMany({ where: { type: 'WITHDRAW', status: 'SUCCESS' } }),
      prisma.investment.findMany(),
      prisma.investmentProfit.findMany(),
      prisma.walletTransaction.findMany({ take: 8, orderBy: { createdAt: 'desc' }, include: { user: true } }),
      prisma.financialProduct.findMany({ take: 5, include: { investments: true }, orderBy: { createdAt: 'desc' } })
    ]);
    const sum = (items: { amount: any }[]) => items.reduce((s, item) => s + asNumber(item.amount), 0);
    return {
      stats: {
        totalUsers,
        totalProducts,
        totalTransactions,
        totalDeposit: sum(deposits),
        totalWithdraw: sum(withdraws),
        totalInvestment: sum(investments),
        totalProfitPaid: sum(profits),
        totalAssetManaged: sum(investments)
      },
      revenueChart: [12, 18, 30, 24, 42, 54, 70, 68, 82, 96, 110, 130],
      transactionChart: [deposits.length, withdraws.length, investments.length, profits.length],
      recentTransactions,
      topProducts: topProducts.map(p => ({ ...p, investmentCount: p.investments.length }))
    };
  },
  async users(page: number, limit: number, skip: number, search?: string) {
    const where = search ? { OR: [{ fullName: { contains: search } }, { email: { contains: search } }, { phone: { contains: search } }] } : {};
    const [items, total] = await Promise.all([
      prisma.user.findMany({ where, include: { roles: { include: { role: true } }, wallet: true }, skip, take: limit, orderBy: { createdAt: 'desc' } }),
      prisma.user.count({ where })
    ]);
    return { items: items.map(({ passwordHash, twoFactorSecret, ...safe }) => safe), meta: buildMeta(page, limit, total) };
  },
  updateUserStatus(id: number, status: 'ACTIVE' | 'LOCKED') {
    return prisma.user.update({ where: { id }, data: { status } });
  }
};
