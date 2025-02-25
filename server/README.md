# NestJS Template with Prisma ORM, Basic Auth and JWT

A modern NestJS application template featuring Prisma ORM integration, JWT authentication, and basic user management.

## Technologies Used

- [NestJS](https://nestjs.com/) - A progressive Node.js framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM for Node.js & TypeScript
- [PostgreSQL](https://www.postgresql.org/) - Open source relational database
- [JWT](https://jwt.io/) - JSON Web Tokens for authentication
- [Docker](https://www.docker.com/) - Containerization platform

## Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose
- npm or yarn package manager

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Setup:
   - Copy the `.env.sample` file to `.env`
   ```bash
   cp .env.sample .env
   ```
   - Update the following variables in `.env`:
     - `DATABASE_URL`: Your PostgreSQL connection string
     - `JWT_SECRET_KEY`: Your JWT secret key

4. Start the PostgreSQL database:
   ```bash
   docker compose up -d
   ```

5. Run Prisma migrations and generate the Prisma client:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

## Running the Application

### Development Mode

run `npm run start:dev` to start the development server.

### Production Mode

run `npm run start:prod` to start the production server.
