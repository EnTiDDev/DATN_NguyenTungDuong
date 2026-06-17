import { PrismaClient, Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { addMonths } from '../src/utils/date';
import { calcExpectedProfit } from '../src/utils/money';

const prisma = new PrismaClient();

const d = (value: number) => new Prisma.Decimal(value);

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.contentPage.deleteMany();
  await prisma.systemSetting.deleteMany();
  await prisma.userActivity.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.investmentProfit.deleteMany();
  await prisma.walletTransaction.deleteMany();
  await prisma.investment.deleteMany();
  await prisma.financialProduct.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.passwordResetOtp.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();

  const adminRole = await prisma.role.create({ data: { name: 'ADMIN', description: 'Quản trị viên hệ thống' } });
  const userRole = await prisma.role.create({ data: { name: 'USER', description: 'Người dùng đầu tư' } });

  await prisma.permission.createMany({
    data: [
      { code: 'USER_READ', description: 'Xem người dùng', roleId: adminRole.id },
      { code: 'PRODUCT_MANAGE', description: 'Quản lý sản phẩm', roleId: adminRole.id },
      { code: 'TRANSACTION_APPROVE', description: 'Duyệt giao dịch', roleId: adminRole.id },
      { code: 'WALLET_USE', description: 'Sử dụng ví', roleId: userRole.id },
      { code: 'INVESTMENT_USE', description: 'Sử dụng đầu tư', roleId: userRole.id }
    ]
  });

  const adminPassword = await bcrypt.hash('Admin@123456', 12);
  const userPassword = await bcrypt.hash('User@123456', 12);

  const admin = await prisma.user.create({
    data: {
      fullName: 'Quản trị viên Easy Invest',
      email: 'admin@easyinvest.vn',
      phone: '0900000001',
      passwordHash: adminPassword,
      wallet: { create: { availableBalance: d(100000000), lockedBalance: d(0) } },
      roles: { create: { roleId: adminRole.id } }
    }
  });

  const user = await prisma.user.create({
    data: {
      fullName: 'Nguyễn Tùng Dương',
      email: 'user@easyinvest.vn',
      phone: '0900000002',
      address: 'Hoàng Mai, Hà Nội',
      passwordHash: userPassword,
      wallet: { create: { availableBalance: d(50000000), lockedBalance: d(10000000) } },
      roles: { create: { roleId: userRole.id } }
    }
  });

  const otherUsers = await Promise.all([
    prisma.user.create({ data: { fullName: 'Trần Minh Anh', email: 'minhanh@easyinvest.vn', phone: '0900000003', passwordHash: userPassword, wallet: { create: { availableBalance: d(25000000), lockedBalance: d(0) } }, roles: { create: { roleId: userRole.id } } } }),
    prisma.user.create({ data: { fullName: 'Lê Hoàng Nam', email: 'hoangnam@easyinvest.vn', phone: '0900000004', passwordHash: userPassword, wallet: { create: { availableBalance: d(32000000), lockedBalance: d(5000000) } }, roles: { create: { roleId: userRole.id } } } }),
    prisma.user.create({ data: { fullName: 'Phạm Thu Hà', email: 'thuha@easyinvest.vn', phone: '0900000005', passwordHash: userPassword, wallet: { create: { availableBalance: d(18000000), lockedBalance: d(0) } }, roles: { create: { roleId: userRole.id } } } })
  ]);

  const categories = await Promise.all([
    prisma.productCategory.create({ data: { name: 'Tiết kiệm', code: 'SAVING', description: 'Sản phẩm tích lũy an toàn' } }),
    prisma.productCategory.create({ data: { name: 'Đầu tư', code: 'INVESTMENT', description: 'Sản phẩm đầu tư sinh lời' } }),
    prisma.productCategory.create({ data: { name: 'Bảo hiểm', code: 'INSURANCE', description: 'Bảo vệ tài chính cá nhân' } }),
    prisma.productCategory.create({ data: { name: 'Quỹ đầu tư', code: 'FUND', description: 'Mô phỏng đầu tư theo quỹ' } }),
    prisma.productCategory.create({ data: { name: 'Staking mô phỏng', code: 'STAKING', description: 'Lợi nhuận mô phỏng theo kỳ hạn' } })
  ]);

  const image = (seed: string) => `https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80&sig=${seed}`;
  const productData = [
    ['Tiết kiệm Linh Hoạt 3M', 'TKLH3M', 0, 6.2, 3, 1000000, 200000000, 'LOW'],
    ['Tiết kiệm An Tâm 6M', 'TKAT6M', 0, 7.1, 6, 2000000, 500000000, 'LOW'],
    ['Gói Đầu Tư Cân Bằng', 'DTCB12', 1, 10.5, 12, 5000000, 700000000, 'MEDIUM'],
    ['Gói Đầu Tư Tăng Trưởng', 'DTTT18', 1, 13.8, 18, 10000000, 1000000000, 'HIGH'],
    ['Bảo hiểm Gia Đình Số', 'BHGD', 2, 4.5, 12, 1000000, 100000000, 'LOW'],
    ['Quỹ ETF Công Nghệ', 'ETFTECH', 3, 11.2, 12, 3000000, 800000000, 'MEDIUM'],
    ['Quỹ Trái Phiếu An Toàn', 'QTPAT', 3, 8.4, 9, 2000000, 500000000, 'LOW'],
    ['Staking USDT 30 ngày', 'STKUSDT30', 4, 9.8, 1, 1000000, 300000000, 'MEDIUM'],
    ['Staking VNDC 90 ngày', 'STKVNDC90', 4, 12.0, 3, 1000000, 400000000, 'MEDIUM'],
    ['Đầu tư Hưu Trí Dài Hạn', 'HTDH36', 1, 14.2, 36, 10000000, 1500000000, 'HIGH']
  ] as const;

  const products = [];
  for (const [name, code, categoryIndex, rate, term, min, max, risk] of productData) {
    products.push(await prisma.financialProduct.create({
      data: {
        name,
        code,
        categoryId: categories[categoryIndex].id,
        shortDescription: `${name} với lãi suất dự kiến ${rate}%/năm`,
        detailDescription: `${name} là sản phẩm tài chính mô phỏng dành cho đồ án, giúp người dùng theo dõi số tiền đầu tư, ngày đáo hạn và lợi nhuận dự kiến.`,
        annualRate: d(rate),
        termMonths: term,
        minAmount: d(min),
        maxAmount: d(max),
        imageUrl: image(code),
        riskLevel: risk as any,
        status: 'ACTIVE'
      }
    }));
  }

  const startDate = new Date();
  const amount = d(10000000);
  const expectedProfit = calcExpectedProfit(amount, products[2].annualRate, products[2].termMonths);
  const investment = await prisma.investment.create({
    data: {
      code: 'DT202606170001',
      userId: user.id,
      productId: products[2].id,
      amount,
      annualRate: products[2].annualRate,
      expectedProfit,
      startDate,
      endDate: addMonths(startDate, products[2].termMonths),
      status: 'ACTIVE'
    }
  });

  await prisma.walletTransaction.createMany({
    data: [
      { code: 'NAP202606170001', userId: user.id, type: 'DEPOSIT', amount: d(50000000), balanceBefore: d(0), balanceAfter: d(50000000), status: 'SUCCESS', content: 'Nạp tiền mô phỏng ban đầu' },
      { code: 'DAUTU202606170001', userId: user.id, type: 'INVESTMENT', amount: d(10000000), balanceBefore: d(50000000), balanceAfter: d(40000000), status: 'SUCCESS', content: 'Đầu tư gói cân bằng' },
      { code: 'CHUYEN202606170001', userId: user.id, targetUserId: otherUsers[0].id, type: 'TRANSFER_SEND', amount: d(1000000), balanceBefore: d(40000000), balanceAfter: d(39000000), status: 'SUCCESS', content: 'Chuyển tiền thử nghiệm' },
      { code: 'RUT202606170001', userId: user.id, type: 'WITHDRAW', amount: d(2000000), balanceBefore: d(39000000), balanceAfter: d(39000000), status: 'PENDING', content: 'Yêu cầu rút tiền đang chờ duyệt' }
    ]
  });

  await prisma.investmentProfit.create({ data: { investmentId: investment.id, amount: expectedProfit } });

  await prisma.notification.createMany({
    data: [
      { userId: user.id, title: 'Chào mừng bạn đến EASY INVEST', message: 'Tài khoản mẫu đã được tạo sẵn để bạn trải nghiệm hệ thống.', type: 'SYSTEM' },
      { userId: user.id, title: 'Đầu tư thành công', message: 'Khoản đầu tư DT202606170001 đang hoạt động.', type: 'INVESTMENT' },
      { userId: admin.id, title: 'Có giao dịch chờ duyệt', message: 'Một yêu cầu rút tiền đang chờ quản trị viên xử lý.', type: 'ADMIN' }
    ]
  });

  await prisma.systemSetting.createMany({ data: [{ key: 'site_name', value: 'EASY INVEST' }, { key: 'demo_mode', value: 'true' }] });
  await prisma.contentPage.createMany({ data: [{ slug: 'about', title: 'Giới thiệu', content: 'EASY INVEST là nền tảng tài chính mô phỏng phục vụ đồ án tốt nghiệp.' }, { slug: 'terms', title: 'Điều khoản', content: 'Mọi giao dịch trong hệ thống là mô phỏng.' }] });
  await prisma.auditLog.create({ data: { userId: admin.id, action: 'SEED_DATABASE', entity: 'SYSTEM', detail: 'Khởi tạo dữ liệu mẫu EASY INVEST' } });

  console.log('Seed EASY INVEST thành công');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
