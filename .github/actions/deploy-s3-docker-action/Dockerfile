FROM node:26-bookworm-slim

# Install required system packages
RUN apt-get update && \
  apt-get install -y --no-install-recommends \
  curl \
  unzip \
  ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install AWS CLI v2
RUN curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" \
  -o awscliv2.zip && \
  unzip awscliv2.zip && \
  ./aws/install && \
  rm -rf aws awscliv2.zip

# Install Node dependencies
COPY package*.json ./
RUN npm ci --omit=dev

COPY main.js .

ENTRYPOINT ["node", "/app/main.js"]