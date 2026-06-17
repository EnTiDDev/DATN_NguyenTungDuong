import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';
import { env } from '../config/env';
import { AppError } from '../middlewares/error.middleware';
import { userRepository } from '../repositories/user.repository';

const sanitize = (user: any) => {
  const { passwordHash, twoFactorSecret, ...safe } = user;
  return { ...safe, roles: user.roles?.map((r: any) => r.role.name) ?? [] };
};

export const userService = {
  async me(userId: number) {
    const user = await userRepository.findById(userId);
    if (!user) throw new AppError('Không tìm thấy người dùng', 404);
    return sanitize(user);
  },
  async updateMe(userId: number, data: { fullName?: string; phone?: string; address?: string; avatarUrl?: string; twoFactorEnabled?: boolean }) {
    const user = await prisma.user.update({ where: { id: userId }, data, include: { roles: { include: { role: true } }, wallet: true } });
    return sanitize(user);
  },
  async changePassword(userId: number, oldPassword: string, newPassword: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new AppError('Không tìm thấy người dùng', 404);
    const ok = await bcrypt.compare(oldPassword, user.passwordHash);
    if (!ok) throw new AppError('Mật khẩu hiện tại không đúng', 400);
    const passwordHash = await bcrypt.hash(newPassword, env.BCRYPT_ROUNDS);
    await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
    return true;
  }
};
