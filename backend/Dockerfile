FROM node:20-alpine

WORKDIR /app

#install dependencies first (for caching)

COPY package*.json ./
RUN npm ci --only=production

# Copy app code

COPY src ./src
COPY migrations ./migrations

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "src/index.js"]