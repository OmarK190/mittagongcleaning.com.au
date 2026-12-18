# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-bookworm-slim AS builder
WORKDIR /app
ARG DEPLOY_ENV=production
ARG GIT_COMMIT=dev
ARG NEXT_PUBLIC_SITE_URL=https://mittagongcleaning.com.au
ARG NEXT_PUBLIC_GA_ID=
ARG NEXT_PUBLIC_KOOKA_SITE_KEY=
ARG NEXT_PUBLIC_ADS_ID=
ENV DEPLOY_ENV=${DEPLOY_ENV}
ENV GIT_COMMIT=${GIT_COMMIT}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_GA_ID=${NEXT_PUBLIC_GA_ID}
ENV NEXT_PUBLIC_KOOKA_SITE_KEY=${NEXT_PUBLIC_KOOKA_SITE_KEY}
ENV NEXT_PUBLIC_ADS_ID=${NEXT_PUBLIC_ADS_ID}
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 8080
CMD ["node", "server.js"]
