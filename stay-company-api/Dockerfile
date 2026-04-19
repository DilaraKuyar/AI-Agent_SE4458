# Node.js kullanıyorsan (Dilara'nın reposu Node.js tabanlı görünüyor)
FROM node:18

WORKDIR /app

# Bağımlılıkları kopyala ve kur
COPY package*.json ./
RUN npm install

# Tüm kodu kopyala
COPY . .

# Midterm API genelde 5000 veya 3000 portunda çalışır
EXPOSE 5000

CMD ["npm", "start"]