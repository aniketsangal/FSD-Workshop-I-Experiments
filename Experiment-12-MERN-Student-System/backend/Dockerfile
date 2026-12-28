FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY models ./models
COPY server.js ./

EXPOSE 5000

CMD ["npm", "start"]
