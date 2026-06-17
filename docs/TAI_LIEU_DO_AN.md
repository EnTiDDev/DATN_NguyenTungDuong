# Tài liệu đồ án EASY INVEST

## 1. Phân tích yêu cầu

EASY INVEST là website mô phỏng cung cấp sản phẩm và dịch vụ tài chính trực tuyến. Hệ thống cho phép người dùng đăng ký, đăng nhập, quản lý ví, nạp tiền mô phỏng, rút tiền mô phỏng, chuyển tiền, đầu tư vào sản phẩm tài chính, xem lợi nhuận dự kiến, lịch sử giao dịch và thông báo. Quản trị viên có thể quản lý người dùng, sản phẩm, giao dịch, khoản đầu tư và thống kê.

## 2. Kiến trúc hệ thống

Hệ thống sử dụng mô hình nhiều lớp:

```txt
React Frontend -> REST API -> Controller -> Service -> Repository -> Prisma ORM -> Database
```

## 3. ERD tóm tắt

```mermaid
erDiagram
  users ||--|| wallets : owns
  users ||--o{ refresh_tokens : has
  users ||--o{ wallet_transactions : creates
  users ||--o{ investments : owns
  users ||--o{ notifications : receives
  product_categories ||--o{ financial_products : contains
  financial_products ||--o{ investments : selected
  investments ||--o{ investment_profits : produces
  roles ||--o{ user_roles : maps
  users ||--o{ user_roles : maps
```

## 4. Database Design

Database gồm các bảng chính: `users`, `roles`, `permissions`, `user_roles`, `refresh_tokens`, `password_reset_otps`, `wallets`, `wallet_transactions`, `product_categories`, `financial_products`, `investments`, `investment_profits`, `notifications`, `user_activities`, `system_settings`, `content_pages`, `audit_logs`.

## 5. API Design

Base URL: `/api/v1`. API chia theo nhóm `auth`, `users`, `wallet`, `products`, `investments`, `transactions`, `notifications`, `admin`. Response thống nhất:

```json
{
  "success": true,
  "message": "Thành công",
  "data": {},
  "meta": {}
}
```

## 6. UI Design

Giao diện theo phong cách fintech hiện đại, dùng màu xanh/tím, sidebar dashboard, topbar, card thống kê, bảng dữ liệu, modal xác nhận, form validate, biểu đồ và responsive mobile.

## 7. Source Tree

Source gồm hai phần chính: `backend` và `frontend`. Backend tách `controllers`, `services`, `repositories`, `routes`, `middlewares`, `validators`, `utils`, `config`. Frontend tách `pages`, `layouts`, `components`, `services`, `store`, `router`, `types`.

## 8. Backend Source Code

Backend dùng ExpressJS TypeScript, Prisma ORM, JWT, bcrypt, zod validation, helmet, cors, rate limit, morgan logger và Swagger.

## 9. Frontend Source Code

Frontend dùng ReactJS TypeScript, Vite, Ant Design, Redux Toolkit, Axios, React Router DOM và ChartJS.

## 10. Security

Hệ thống triển khai JWT Access Token, Refresh Token, BCrypt Hash Password, Role-Based Access Control, Helmet, CORS, Rate Limit, validate input bằng Zod và không trả password ra response.

## 11. Docker

Docker Compose gồm mysql, redis, backend, frontend và nginx reverse proxy.

## 12. CI/CD

GitHub Actions thực hiện cài đặt dependency, generate Prisma client và build backend/frontend.

## 13. Test Cases

Các nhóm test nên triển khai khi bảo vệ mở rộng: đăng ký, đăng nhập, tạo nạp tiền, chuyển tiền, đầu tư, duyệt giao dịch admin, xem danh sách sản phẩm.

## 14. Deployment Guide

Có thể deploy frontend lên Vercel/Netlify và backend lên Render/Railway. Khi deploy cần cấu hình biến môi trường `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `FRONTEND_URL`.

## 15. User Manual

Người dùng đăng nhập bằng tài khoản mẫu, vào Dashboard để xem tổng tài sản, vào Ví để nạp/rút/chuyển tiền, vào Sản phẩm để đầu tư, vào Giao dịch để xem lịch sử. Admin đăng nhập tài khoản admin để quản lý dữ liệu.
