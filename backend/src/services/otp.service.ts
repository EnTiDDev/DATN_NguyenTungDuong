import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';
import { generateOtp } from '../utils/generateCode';
import { mailService } from './mail.service';

export const otpService = {
  async createPasswordOtp(userId: number, email: string) {
    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);
    await prisma.passwordResetOtp.create({
      data: { userId, otpHash, expiresAt: new Date(Date.now() + 10 * 60 * 1000) }
    });
    await mailService.sendOtp(email, otp);
    return otp;
  },
  async verifyPasswordOtp(userId: number, otp: string) {
    const records = await prisma.passwordResetOtp.findMany({
      where: { userId, used: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' }
    });
    for (const record of records) {
      const ok = await bcrypt.compare(otp, record.otpHash);
      if (ok) return record;
    }
    return null;
  }
};
