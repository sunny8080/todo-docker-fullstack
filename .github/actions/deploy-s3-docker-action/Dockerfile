FROM node:26-alpine

# Install AWS CLI dependencies
RUN apk add --no-cache python3 py3-pip aws-cli

WORKDIR /app

# Install Node dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy JavaScript code
COPY main.js .

ENTRYPOINT ["node", "/app/main.js"]