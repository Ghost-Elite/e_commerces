# E-commerce SaaS Architecture

This project follows the technical architecture specification for a scalable, cloud-native E-commerce SaaS.

## Structure

- **frontend/**: Next.js 15 application (App Router, Server Components)
- **backend/**: Node.js API (NestJS, PostgreSQL, Redis)
- **docker-compose.yml**: Local development infrastructure

## Getting Started

1.  **Prerequisites**: Node.js 20+, PostgreSQL 16+, Redis 7+.
2.  **Environment Setup**:
    -   Ensure PostgreSQL and Redis are running locally.
    -   Update `backend/.env` with your local database credentials if they differ from defaults.
3.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    npm run prisma:generate
    npm run dev
    ```
4.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

## Tech Stack

-   **Frontend**: Next.js, TailwindCSS, TypeScript
-   **Backend**: NestJS, Prisma, PostgreSQL, Redis
-   **Infrastructure**: Railway (Backend), Vercel (Frontend)
# e_commerces
