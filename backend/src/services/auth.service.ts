import bcrypt from 'bcryptjs';
import speakeasy from 'speakeasy';
import { prisma } from '../config/database';
import { env } from '../config/env';
import { AppError } from '../middlewares/error.middleware';
import { userRepository } from '../repositories/user.repository';
import { ROLES } from '../constants/roles';
import { otpService } from './otp.service';
import { saveRefreshToken, signAccessToken, signRefreshToken, verifyRefreshToken, revokeRefreshToken } from './token.service';

const sanitizeUser = (user: any) => {
  if (!user) return user;
  const { passwordHash, twoFactorSecret, ...safe } = user;
  return { ...safe, roles: user.roles?.map((r: any) => r.role.name) ?? [] };
};

const buildTokens = async (user: any) => {
  const roles = user.roles?.map((item: any) => item.role.name) ?? [];
  const payload = { id: user.id, email: user.email, roles };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await saveRefreshToken(refreshToken, user.id);
  return { accessToken, refreshToken };
};

export const authService = {
  async register(input: { fullName: string; email: string; phone: string; password: string }) {
    const existed = await prisma.user.findFirst({ where: { OR: [{ email: input.email }, { phone: input.phone }] } });
    if (existed) throw new AppError('Email hoặc số điện thoại đã được sử dụng', 409);

    const role = await prisma.role.findUnique({ where: { name: ROLES.USER } });
    if (!role) throw new AppError('Chưa có role USER trong hệ thống', 500);

    const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_ROUNDS);
    const user = await prisma.user.create({
      data: {
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        passwordHash,
        wallet: { create: { availableBalance: 0, lockedBalance: 0 } },
        roles: { create: { roleId: role.id } },
        notifications: { create: { title: 'Chào mừng đến với EASY INVEST', message: 'Tài khoản của bạn đã được tạo thành công.' } }
      },
      include: { roles: { include: { role: true } }, wallet: true }
    });
    return sanitizeUser(user);
  },

  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new AppError('Email hoặc mật khẩu không đúng', 401);
    if (user.status !== 'ACTIVE') throw new AppError('Tài khoản đang bị khóa', 403);
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new AppError('Email hoặc mật khẩu không đúng', 401);
    const tokens = await buildTokens(user);
    await prisma.userActivity.create({ data: { userId: user.id, action: 'LOGIN' } });
    return { user: sanitizeUser(user), ...tokens };
  },

  async refreshToken(refreshToken: string) {
    const payload = await verifyRefreshToken(refreshToken);
    const user = await userRepository.findById(payload.id);
    if (!user) throw new AppError('Không tìm thấy người dùng', 404);
    const accessToken = signAccessToken({ id: user.id, email: user.email, roles: user.roles.map(item => item.role.name) });
    return { accessToken };
  },

  async logout(refreshToken: string) {
    await revokeRefreshToken(refreshToken);
    return true;
  },

  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { message: 'Nếu email tồn tại, hệ thống đã gửi OTP' };
    const otp = await otpService.createPasswordOtp(user.id, email);
    return { message: 'Đã gửi OTP qua email. Khi chưa cấu hình mail thật, OTP được in ở terminal backend.', demoOtp: otp };
  },

  async verifyOtp(email: string, otp: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new AppError('Email không tồn tại', 404);
    const record = await otpService.verifyPasswordOtp(user.id, otp);
    if (!record) throw new AppError('OTP không đúng hoặc đã hết hạn', 400);
    return true;
  },

  async resetPassword(email: string, otp: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new AppError('Email không tồn tại', 404);
    const record = await otpService.verifyPasswordOtp(user.id, otp);
    if (!record) throw new AppError('OTP không đúng hoặc đã hết hạn', 400);
    const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS);
    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { passwordHash } }),
      prisma.passwordResetOtp.update({ where: { id: record.id }, data: { used: true } })
    ]);
    return true;
  },

  async enable2fa(userId: number) {
    const secret = speakeasy.generateSecret({ name: 'EASY INVEST' });
    await prisma.user.update({ where: { id: userId }, data: { twoFactorSecret: secret.base32, twoFactorEnabled: true } });
    return { secret: secret.base32, otpauthUrl: secret.otpauth_url };
  },

  async verify2fa(userId: number, token: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.twoFactorSecret) throw new AppError('Người dùng chưa bật 2FA', 400);
    const verified = speakeasy.totp.verify({ secret: user.twoFactorSecret, encoding: 'base32', token });
    if (!verified) throw new AppError('Mã 2FA không đúng', 400);
    return true;
  }
};
