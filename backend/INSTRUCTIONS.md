# ShepherdOS Backend

## Setup
1.  **Install Dependencies**:
    ```bash
    cd backend
    npm install
    ```
2.  **Environment**:
    - Copy `.env.example` to `.env` (if exists) or create one.
    - Set `DATABASE_URL="postgresql://user:password@localhost:5432/shepherd_os"`
3.  **Database**:
    - Run `npx prisma migrate dev` to creating tables (once schema is defined).

## Running
- Development: `npm run start:dev`
- Production: `npm run start:prod`

## Church Isolation
- All API requests MUST include the header: `x-church-id: <UUID>`
- Middleware (`ChurchContextMiddleware`) enforces this globally.
