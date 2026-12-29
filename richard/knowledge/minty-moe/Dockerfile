FROM node:22-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 python3-pip espeak-ng g++ ca-certificates \
    && rm -rf /var/lib/apt/lists/*

RUN python3 -m pip install --no-cache-dir --break-system-packages piper-tts==1.9.2 \
    && mkdir -p /app/voices \
    && (python3 -m piper_tts.download_voices en_US-lessac-medium --data-dir /app/voices || true)

ENV NODE_ENV=production
ENV PORT=8080

COPY . .

EXPOSE 8080

CMD ["node", "server.js"]
