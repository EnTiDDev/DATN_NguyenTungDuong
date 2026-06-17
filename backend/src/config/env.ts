import dotenv from 'dotenv';

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 8081),
  DATABASE_URL: process.env.DATABASE_URL ?? 'file:./dev.db',
  FRONTEND_URL: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET ?? 'easy_invest_access_secret_change_me',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET ?? 'easy_invest_refresh_secret_change_me',
  JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY ?? '1d',
  JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY ?? '7d',
  BCRYPT_ROUNDS: Number(process.env.BCRYPT_ROUNDS ?? 12),
  MAIL_HOST: process.env.MAIL_HOST ?? 'smtp.gmail.com',
  MAIL_PORT: Number(process.env.MAIL_PORT ?? 587),
  MAIL_USER: process.env.MAIL_USER ?? '',
  MAIL_PASS: process.env.MAIL_PASS ?? '',
  MAIL_FROM: process.env.MAIL_FROM ?? 'Easy Invest <noreply@easyinvest.vn>'
};
