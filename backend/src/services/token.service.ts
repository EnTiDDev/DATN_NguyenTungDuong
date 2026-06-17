import crypto from 'crypto';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { prisma } from '../config/database';

export const hashToken = (token: string): string => crypto.createHash('sha256').update(token).digest('hex');

export const signAccessToken = (payload: { id: number; email: string; roles: string[] }) => {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRY } as SignOptions);
};

export const signRefreshToken = (payload: { id: number; email: string; roles: string[] }) => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRY } as SignOptions);
};

export const saveRefreshToken = async (token: string, userId: number) => {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return prisma.refreshToken.create({ data: { tokenHash: hashToken(token), userId, expiresAt } });
};

export const revokeRefreshToken = async (token: string) => {
  await prisma.refreshToken.updateMany({ where: { tokenHash: hashToken(token) }, data: { revoked: true } });
};

export const verifyRefreshToken = async (token: string) => {
  const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as { id: number; email: string; roles: string[] };
  const record = await prisma.refreshToken.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!record || record.revoked || record.expiresAt < new Date()) throw new Error('Refresh token không hợp lệ');
  return payload;
};
