FROM node:18-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# MCP server genelde stdio üzerinden haberleştiği için EXPOSE gerekmez 
# ama debug için istersen bir port verebilirsin.
CMD ["node", "index.js"]