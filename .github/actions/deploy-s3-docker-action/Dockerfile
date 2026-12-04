FROM node:26-alpine

WORKDIR /app

# Install Node dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy JavaScript code
COPY main.js .

ENTRYPOINT ["node", "/app/main.js"]