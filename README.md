# СтройКонтур (Stroy Platform)

SaaS-платформа для строительных и ремонтных компаний: заявки, объекты, этапы работ, аренда техники, бригады, склады, сметы и публичный сайт компании.

## Стек

- Frontend: Vue 3, TypeScript, Vite, Pinia, Vue Router
- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL
- Auth: JWT, bcrypt
- Validation: Zod
- Docs: Swagger
- Deploy: Vercel / Render / Neon (в планах Docker)

## Модули

- Заявки (лиды, статусы, ответственные)
- Объекты и этапы работ
- Аренда техники (брони, календарь)
- Бригады и сотрудники (роли)
- Склады и материалы
- Сметы
- Аналитика
- Публичный сайт компании

## Запуск

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run dev

cd frontend
cp .env.example .env
npm install
npm run dev
