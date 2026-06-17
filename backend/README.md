# Backend EASY INVEST

## Chạy backend

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

API chạy tại `http://localhost:8081/api/v1`.
Swagger chạy tại `http://localhost:8081/api/docs`.
