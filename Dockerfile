FROM node:20-alpine

WORKDIR /app

COPY package.json index.mjs LICENSE README.md ./

ENTRYPOINT ["node", "/app/index.mjs"]
