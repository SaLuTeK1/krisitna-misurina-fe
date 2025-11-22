FROM node:18-alpine

WORKDIR /app

# щоб краще кешувалось
COPY package*.json ./

# якщо ти в CI — краще npm ci, але можна лишити npm install, якщо локально ставив через npm
RUN npm ci --omit=dev || npm install --omit=dev

# копіюємо код
COPY . .

# виставляємо прод-оточення
ENV NODE_ENV=production

# білд
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
