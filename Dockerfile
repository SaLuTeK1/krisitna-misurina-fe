FROM node:18-alpine

WORKDIR /app

# щоб краще кешувалось
COPY package*.json ./

# Встановлюємо ВСІ залежності (включаючи dev), бо вони потрібні для build
RUN npm ci || npm install

# копіюємо код
COPY . .

# виставляємо прод-оточення
ENV NODE_ENV=production

# білд
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
