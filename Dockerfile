FROM node:18-alpine

WORKDIR /app

# щоб краще кешувалось
COPY package*.json ./

# Встановлюємо ВСІ залежності (включаючи dev), бо вони потрібні для build
RUN npm ci || npm install

# копіюємо код
COPY . .

# 🔹 Приймаємо build-args з docker build
ARG NODE_ENV
ARG NEXT_PUBLIC_API_URL
ARG BASE_URL

# 🔹 Прописуємо їх в ENV, щоб Next бачив їх під час build
ENV NODE_ENV=${NODE_ENV:-production}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV BASE_URL=${BASE_URL}

# білд
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
