FROM node:24-alpine AS build
WORKDIR /app
COPY package.json ./
COPY catalog/ catalog/
COPY public/ public/
COPY scripts/build.mjs scripts/
RUN node scripts/build.mjs

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8787 DATA_DIR=/data NODE_USE_ENV_PROXY=1
COPY --from=build /app/dist dist/
COPY launcher.mjs package.json ./
COPY server/ server/
RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 8787
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=4s --start-period=5s --retries=3 CMD ["node","-e","fetch('http://127.0.0.1:8787/health',{signal:AbortSignal.timeout(3000)}).then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"]
CMD ["node","launcher.mjs"]
