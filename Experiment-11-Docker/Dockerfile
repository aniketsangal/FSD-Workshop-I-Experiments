# Official Node.js LTS base image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first for better layer caching
COPY package.json package-lock.json ./

# Install production dependencies cleanly
RUN npm ci --omit=dev

# Copy application source files
COPY models ./models
COPY server.js ./

# Expose the application port
EXPOSE 3000

# Runtime configuration must be passed via environment variables (-e or docker-compose)
CMD ["npm", "start"]
