import { Prisma, TransactionStatus, TransactionType } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { addMonths } from '../utils/date';
import { generateCode } from '../utils/generateCode';
import { asNumber, calcExpectedProfit, toDecimal } from '../utils/money';
import { buildMeta } from '../utils/pagination';

export const investmentService = {
  async calculate(productId: number, amountInput: number) {
    const product = await prisma.financialProduct.findUnique({ where: { id: productId }, include: { category: true } });
    if (!product || product.status !== 'ACTIVE') throw new AppError('Sản phẩm không khả dụng', 404);
    const amount = toDecimal(amountInput);
    const expectedProfit = calcExpectedProfit(amount, product.annualRate, product.termMonths);
    return { product, amount, expectedProfit, startDate: new Date(), endDate: addMonths(new Date(), product.termMonths) };
  },

  async create(userId: number, productId: number, amountInput: number) {
    const product = await prisma.financialProduct.findUnique({ where: { id: productId } });
    if (!product || product.status !== 'ACTIVE') throw new AppError('Sản phẩm không khả dụng', 404);
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);
    const amount = toDecimal(amountInput);
    if (amount.lt(product.minAmount)) throw new AppError('Số tiền đầu tư thấp hơn mức tối thiểu', 400);
    if (amount.gt(product.maxAmount)) throw new AppError('Số tiền đầu tư vượt mức tối đa', 400);
    if (wallet.availableBalance.lt(amount)) throw new AppError('Số dư ví không đủ để đầu tư', 400);

    const expectedProfit = calcExpectedProfit(amount, product.annualRate, product.termMonths);
    const startDate = new Date();
    const endDate = addMonths(startDate, product.termMonths);

    return prisma.$transaction(async tx => {
      await tx.wallet.update({ where: { userId }, data: { availableBalance: wallet.availableBalance.minus(amount), lockedBalance: wallet.lockedBalance.plus(amount) } });
      const investment = await tx.investment.create({ data: { code: generateCode('DT'), userId, productId, amount, annualRate: product.annualRate, expectedProfit, startDate, endDate }, include: { product: true } });
      await tx.walletTransaction.create({ data: { code: generateCode('DAUTU'), userId, type: TransactionType.INVESTMENT, amount, balanceBefore: wallet.availableBalance, balanceAfter: wallet.availableBalance.minus(amount), status: TransactionStatus.SUCCESS, content: `Đầu tư sản phẩm ${product.name}` } });
      await tx.notification.create({ data: { userId, title: 'Đầu tư thành công', message: `Khoản đầu tư ${investment.code} đã được tạo. Lợi nhuận dự kiến ${asNumber(expectedProfit).toLocaleString('vi-VN')}đ.` } });
      return investment;
    });
  },

  async list(userId: number | null, filters: any) {
    const where: Prisma.InvestmentWhereInput = {};
    if (userId) where.userId = userId;
    if (filters.status) where.status = filters.status;
    const [items, total] = await Promise.all([
      prisma.investment.findMany({ where, include: { product: true, user: true }, skip: filters.skip, take: filters.limit, orderBy: { createdAt: 'desc' } }),
      prisma.investment.count({ where })
    ]);
    return { items, meta: buildMeta(filters.page, filters.limit, total) };
  },

  async detail(userId: number | null, id: number) {
    const where: Prisma.InvestmentWhereInput = { id };
    if (userId) where.userId = userId;
    const investment = await prisma.investment.findFirst({ where, include: { product: true, profits: true, user: true } });
    if (!investment) throw new AppError('Không tìm thấy khoản đầu tư', 404);
    return investment;
  },

  async complete(id: number) {
    const investment = await prisma.investment.findUnique({ where: { id }, include: { user: { include: { wallet: true } }, product: true } });
    if (!investment) throw new AppError('Không tìm thấy khoản đầu tư', 404);
    if (investment.status !== 'ACTIVE') throw new AppError('Khoản đầu tư đã hoàn tất hoặc hủy', 400);
    const wallet = investment.user.wallet;
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);
    const payout = investment.amount.plus(investment.expectedProfit);

    return prisma.$transaction(async tx => {
      await tx.wallet.update({ where: { userId: investment.userId }, data: { lockedBalance: wallet.lockedBalance.minus(investment.amount), availableBalance: wallet.availableBalance.plus(payout) } });
      const updated = await tx.investment.update({ where: { id }, data: { status: 'COMPLETED' } });
      await tx.investmentProfit.create({ data: { investmentId: id, amount: investment.expectedProfit, paidAt: new Date() } });
      await tx.walletTransaction.create({ data: { code: generateCode('LAI'), userId: investment.userId, type: TransactionType.PROFIT, amount: investment.expectedProfit, balanceBefore: wallet.availableBalance, balanceAfter: wallet.availableBalance.plus(payout), status: TransactionStatus.SUCCESS, content: `Hoàn tất khoản đầu tư ${investment.code}` } });
      await tx.notification.create({ data: { userId: investment.userId, title: 'Khoản đầu tư đã đáo hạn', message: `Bạn đã nhận gốc và lãi từ ${investment.product.name}.` } });
      return updated;
    });
  }
};
