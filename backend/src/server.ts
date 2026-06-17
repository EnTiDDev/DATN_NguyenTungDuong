import { app } from './app';
import { env } from './config/env';
import { prisma } from './config/database';

const start = async () => {
  try {
    await prisma.$connect();
    app.listen(env.PORT, () => {
      console.log(`EASY INVEST API chạy tại http://localhost:${env.PORT}`);
      console.log(`Swagger: http://localhost:${env.PORT}/api/docs`);
    });
  } catch (error) {
    console.error('Không thể khởi động backend', error);
    process.exit(1);
  }
};

start();
