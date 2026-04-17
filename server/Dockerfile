# Dockerfile for the Node server service
FROM node:20-alpine

RUN npm install -g nodemon

WORKDIR /app

COPY . .

RUN npm install

EXPOSE 8000

CMD [ "npm", "start" ]