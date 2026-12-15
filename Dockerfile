# syntax=docker/dockerfile:1.7
FROM node:22-alpine

LABEL org.opencontainers.image.title="velopact-mcp" \
      org.opencontainers.image.description="Local zero-knowledge MCP server for Velopact encrypted PDF signing" \
      org.opencontainers.image.url="https://velopact.com/agents/local" \
      org.opencontainers.image.source="https://github.com/AliAdil55/velopact-mcp" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="2.2.0"

WORKDIR /app

COPY package.json index.mjs markdown-pdf.mjs sdk-bundle.mjs manifest.json server.json LICENSE README.md ./

RUN chown -R node:node /app
USER node

ENV NODE_ENV=production \
    VELOPACT_BASE_URL=https://velopact.com

ENTRYPOINT ["node", "/app/index.mjs"]
