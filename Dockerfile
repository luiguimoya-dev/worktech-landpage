# Imagen para publicar Worktech (Railway, Fly.io, Render o cualquier VPS con Docker)
FROM node:22-alpine
ENV NODE_ENV=production PORT=8080 TRUST_PROXY=1 DB_FILE=/datos/worktech.db UPLOADS_DIR=/datos/uploads
WORKDIR /app
COPY . .
# /datos debe montarse como volumen persistente: ahí viven la base de datos y las fotos
RUN mkdir -p /datos/uploads && chown -R node:node /datos /app
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
