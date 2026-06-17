# EASY INVEST - Đồ án tốt nghiệp

**Đề tài:** Xây dựng hệ thống EASY INVEST - Website cung cấp sản phẩm và dịch vụ tài chính trực tuyến.

Dự án gồm:

- Backend: NodeJS + Express + TypeScript + Prisma ORM + JWT + Swagger.
- Frontend: ReactJS + Vite + TypeScript + Ant Design + Redux Toolkit + ChartJS.
- Database mặc định để chạy demo nhanh: SQLite qua Prisma, không cần cài XAMPP/MySQL.
- Có file `database/easy_invest.sql` để tham khảo/đưa vào báo cáo theo hướng MySQL.
- Có Docker Compose mẫu gồm backend, frontend, mysql, redis, nginx.

## Tài khoản mẫu

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Admin | admin@easyinvest.vn | Admin@123456 |
| User | user@easyinvest.vn | User@123456 |

## Chạy nhanh bằng npm

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Backend chạy tại: `http://localhost:8081`

Swagger API: `http://localhost:8081/api/docs`

### 2. Frontend

Mở terminal mới:

```bash
cd frontend
npm install
npm run dev
```

Frontend chạy tại: `http://localhost:5173`


## Dùng MySQL thay SQLite

Mặc định project dùng SQLite để bạn chạy demo nhanh bằng npm. Nếu muốn chuyển sang MySQL đúng hướng triển khai doanh nghiệp, dùng file `backend/prisma/schema.mysql.prisma` làm schema chính, đặt `DATABASE_URL="mysql://root:password@localhost:3306/easy_invest"`, sau đó chạy lại `npx prisma migrate dev` và `npx prisma db seed`.

## Chạy bằng Docker

```bash
docker compose up -d --build
```

## Cấu trúc chính

```txt
easy-invest/
├── backend/
├── frontend/
├── database/
├── docs/
├── nginx/
├── docker-compose.yml
└── README.md
```

## Lưu ý phạm vi đồ án

Đây là hệ thống mô phỏng phục vụ đồ án tốt nghiệp. Các chức năng nạp tiền, rút tiền, chuyển tiền, đầu tư, lợi nhuận và QR banking đều là dữ liệu mô phỏng, không kết nối ngân hàng thật và không xử lý tiền thật.
