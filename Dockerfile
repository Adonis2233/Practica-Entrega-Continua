FROM node:20-alpine

WORKDIR /app

# Copiar primero las dependencias aprovecha la caché de capas
COPY package*.json ./
RUN npm install --omit=dev

COPY app.js .

EXPOSE 3000

CMD ["node", "app.js"]