# Use Node.js base image
FROM node:23

# Set the working directory
WORKDIR /server

# Install PostgreSQL client
# RUN apt update && apt install -y postgresql-client

# Copy package.json and package-lock.json
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

RUN npx playwright install
RUN npx playwright install-deps

# Copy .env.sample file
COPY .env.sample .env

# Copy the entire app
COPY . .

# Start the Next.js app in production mode
CMD ["npm", "run", "start"]