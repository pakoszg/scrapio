# NestJS Application with Nginx and PostgreSQL

A modern web application featuring NestJS backend, Nginx reverse proxy, and PostgreSQL database, all containerized with Docker.

## Technologies Used

- **Backend:**

  - [NestJS](https://nestjs.com/) - A progressive Node.js framework
  - [Prisma](https://www.prisma.io/) - Next-generation ORM
  - [JWT](https://jwt.io/) - JSON Web Token authentication

- **Database:**

  - [PostgreSQL](https://www.postgresql.org/) - Relational database

- **Proxy:**

  - [Nginx](https://nginx.org/) - High-performance HTTP server and reverse proxy

- **Containerization:**
  - [Docker](https://www.docker.com/) - Containerization platform
  - [Docker Compose](https://docs.docker.com/compose/) - Multi-container orchestration

## Project Structure

```
├── nginx/
│   ├── Dockerfile
│   └── default.conf
├── server/
│   ├── src/
│   ├── prisma/
│   ├── Dockerfile
│   └── .env.sample
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Docker and Docker Compose installed on your system
- Git (optional)

## Getting Started

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

2. Environment Setup:

   - Copy the sample environment file:

   ```bash
   cp server/.env.sample server/.env
   ```

   - Update the environment variables in `server/.env`:
     - Set `JWT_SECRET_KEY`
     - Verify `DATABASE_URL` (default should work with Docker setup)

3. Start the application:

```bash
docker compose up -d
```

This will start:

- PostgreSQL database on port 5432 (internal)
- NestJS server
- Nginx reverse proxy on port 80

4. Access the application:
   - The application will be available at `http://localhost`
   - All requests will be proxied through Nginx to the NestJS server

## Development

- View logs:

```bash
docker compose logs -f
```

- Rebuild containers:

```bash
docker compose up -d --build
```

- Stop the application:

```bash
docker compose down
```

## API Documentation

The application includes:

- User authentication with JWT
- Protected routes using Guards
- Database integration with Prisma ORM

## License

[MIT License](LICENSE)
