import { Prisma, TransactionStatus, TransactionType } from '@prisma/client';
import QRCode from 'qrcode';
import { prisma } from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { userRepository } from '../repositories/user.repository';
import { generateCode } from '../utils/generateCode';
import { toDecimal, asNumber } from '../utils/money';
import { buildMeta } from '../utils/pagination';
import { notificationService } from './notification.service';

export const walletService = {
  async summary(userId: number) {
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);
    const investments = await prisma.investment.findMany({ where: { userId } });
    const totalInvested = investments.reduce((sum, item) => sum + asNumber(item.amount), 0);
    const expectedProfit = investments.reduce((sum, item) => sum + asNumber(item.expectedProfit), 0);
    return { wallet, totalAsset: asNumber(wallet.availableBalance) + asNumber(wallet.lockedBalance), totalInvested, expectedProfit };
  },

  async deposit(userId: number, amountInput: number) {
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);
    const amount = toDecimal(amountInput);
    const code = generateCode('NAP');
    const qrDataUrl = await QRCode.toDataURL(`EASY_INVEST|${code}|${amountInput}|${userId}`);
    return prisma.walletTransaction.create({
      data: { code, userId, type: TransactionType.DEPOSIT, amount, balanceBefore: wallet.availableBalance, balanceAfter: wallet.availableBalance, status: TransactionStatus.PENDING, content: 'Nạp tiền mô phỏng qua QR Banking', qrDataUrl }
    });
  },

  async withdraw(userId: number, amountInput: number, bankName: string, bankAccount: string) {
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);
    const amount = toDecimal(amountInput);
    if (wallet.availableBalance.lt(amount)) throw new AppError('Số dư khả dụng không đủ', 400);
    return prisma.walletTransaction.create({
      data: { code: generateCode('RUT'), userId, type: TransactionType.WITHDRAW, amount, balanceBefore: wallet.availableBalance, balanceAfter: wallet.availableBalance, status: TransactionStatus.PENDING, bankName, bankAccount, content: 'Rút tiền mô phỏng về tài khoản ngân hàng' }
    });
  },

  async transfer(userId: number, receiver: string, amountInput: number, content?: string) {
    const sender = await userRepository.findById(userId);
    const target = await userRepository.findByEmailOrPhone(receiver);
    if (!sender?.wallet) throw new AppError('Không tìm thấy ví người gửi', 404);
    if (!target?.wallet) throw new AppError('Không tìm thấy người nhận', 404);
    if (target.id === userId) throw new AppError('Không thể chuyển tiền cho chính mình', 400);
    const amount = toDecimal(amountInput);
    if (sender.wallet.availableBalance.lt(amount)) throw new AppError('Số dư khả dụng không đủ', 400);

    return prisma.$transaction(async tx => {
      const senderAfter = sender.wallet!.availableBalance.minus(amount);
      const targetAfter = target.wallet!.availableBalance.plus(amount);
      await tx.wallet.update({ where: { userId }, data: { availableBalance: senderAfter } });
      await tx.wallet.update({ where: { userId: target.id }, data: { availableBalance: targetAfter } });
      const sendTx = await tx.walletTransaction.create({ data: { code: generateCode('CHUYEN'), userId, targetUserId: target.id, type: TransactionType.TRANSFER_SEND, amount, balanceBefore: sender.wallet!.availableBalance, balanceAfter: senderAfter, status: TransactionStatus.SUCCESS, content } });
      await tx.walletTransaction.create({ data: { code: generateCode('NHAN'), userId: target.id, targetUserId: userId, type: TransactionType.TRANSFER_RECEIVE, amount, balanceBefore: target.wallet!.availableBalance, balanceAfter: targetAfter, status: TransactionStatus.SUCCESS, content: content || `Nhận tiền từ ${sender.email}` } });
      await tx.notification.create({ data: { userId, title: 'Chuyển tiền thành công', message: `Bạn đã chuyển ${amountInput.toLocaleString('vi-VN')}đ cho ${target.email}` } });
      await tx.notification.create({ data: { userId: target.id, title: 'Bạn vừa nhận tiền', message: `Bạn nhận ${amountInput.toLocaleString('vi-VN')}đ từ ${sender.email}` } });
      return sendTx;
    });
  },

  async transactions(userId: number, filters: any) {
    const where: Prisma.WalletTransactionWhereInput = { userId };
    if (filters.type) where.type = filters.type;
    if (filters.status) where.status = filters.status;
    if (filters.search) where.code = { contains: filters.search };
    const [items, total] = await Promise.all([
      prisma.walletTransaction.findMany({ where, skip: filters.skip, take: filters.limit, orderBy: { createdAt: 'desc' } }),
      prisma.walletTransaction.count({ where })
    ]);
    return { items, meta: buildMeta(filters.page, filters.limit, total) };
  },

  async approveTransaction(id: number) {
    const txRecord = await prisma.walletTransaction.findUnique({ where: { id } });
    if (!txRecord) throw new AppError('Không tìm thấy giao dịch', 404);
    if (txRecord.status !== TransactionStatus.PENDING) throw new AppError('Giao dịch đã được xử lý', 400);
    const wallet = await prisma.wallet.findUnique({ where: { userId: txRecord.userId } });
    if (!wallet) throw new AppError('Không tìm thấy ví', 404);

    return prisma.$transaction(async tx => {
      let balanceAfter = wallet.availableBalance;
      if (txRecord.type === TransactionType.DEPOSIT) {
        balanceAfter = wallet.availableBalance.plus(txRecord.amount);
      } else if (txRecord.type === TransactionType.WITHDRAW) {
        if (wallet.availableBalance.lt(txRecord.amount)) throw new AppError('Số dư không đủ để duyệt rút tiền', 400);
        balanceAfter = wallet.availableBalance.minus(txRecord.amount);
      }
      await tx.wallet.update({ where: { userId: txRecord.userId }, data: { availableBalance: balanceAfter } });
      const updated = await tx.walletTransaction.update({ where: { id }, data: { status: TransactionStatus.SUCCESS, balanceBefore: wallet.availableBalance, balanceAfter } });
      await tx.notification.create({ data: { userId: txRecord.userId, title: 'Giao dịch đã được duyệt', message: `Giao dịch ${txRecord.code} đã thành công.` } });
      return updated;
    });
  },

  async rejectTransaction(id: number) {
    const txRecord = await prisma.walletTransaction.findUnique({ where: { id } });
    if (!txRecord) throw new AppError('Không tìm thấy giao dịch', 404);
    const updated = await prisma.walletTransaction.update({ where: { id }, data: { status: TransactionStatus.FAILED } });
    await notificationService.create(txRecord.userId, 'Giao dịch bị từ chối', `Giao dịch ${txRecord.code} không được duyệt.`);
    return updated;
  }
};
