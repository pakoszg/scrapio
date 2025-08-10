This is a hardverapro.hu scraper application written in NestJS, Typescript and React with a dockerized development environment.
A minimal CI/CD pipeline is also set up with Github actions. 
It uses playwright with Chromium to open pages and extract data.

The aim of the project was to try out NestJS, Prisma ORM. Also I wanted to learn how host an app on a VPS and create a CI/CD pipeline using Docker containers.

How to start:

1. clone the repo
2. cd docker
3. run `docker compose up --watch --build`

Note: The project is not ready. Scraping will start right away if started. 
