import { prisma } from '../config/database';
import { AppError } from '../middlewares/error.middleware';

export const notificationService = {
  list(userId: number) {
    return prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  },
  create(userId: number, title: string, message: string, type = 'SYSTEM') {
    return prisma.notification.create({ data: { userId, title, message, type } });
  },
  async markRead(userId: number, id: number) {
    const item = await prisma.notification.findFirst({ where: { id, userId } });
    if (!item) throw new AppError('Không tìm thấy thông báo', 404);
    return prisma.notification.update({ where: { id }, data: { isRead: true } });
  },
  markAllRead(userId: number) {
    return prisma.notification.updateMany({ where: { userId }, data: { isRead: true } });
  },
  async remove(userId: number, id: number) {
    const item = await prisma.notification.findFirst({ where: { id, userId } });
    if (!item) throw new AppError('Không tìm thấy thông báo', 404);
    return prisma.notification.delete({ where: { id } });
  }
};
