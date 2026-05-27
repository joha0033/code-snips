FROM node:20:latest

WORKDIR /app

ARG API_KEY
ENV API_KEY=${API_KEY}

COPY . .
RUN npm install

EXPOSE 3000
CMD ["node", "dist/index.js"]
