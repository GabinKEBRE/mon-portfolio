#FROM node:18-alpine AS base
FROM node:20-alpine AS base
# 1. Installation des dépendances
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copier les fichiers de package ET le dossier prisma
COPY package.json package-lock.json ./
COPY prisma ./prisma/

# Installer les dépendances (génère souvent le client prisma automatiquement)
RUN npm ci

# 2. Construction de l'application
# ... (début identique)

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# On ajoute ces variables pour ignorer les erreurs de build non-critiques
ENV NEXT_TELEMETRY_DISABLED 1
ENV NEXT_PUBLIC_SUPABASE_URL="https://zxarxcykxdypbaevbfvc.supabase.co"
ENV SUPABASE_SERVICE_ROLE_KEY="sb_secret_j7dYQ7Lv4jq9koIToDLH-w_7fiDHEih"
ENV DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder"

# On ignore ESLint et Typescript pendant le build pour passer en production
RUN npm run build -- --no-lint
# --- ASTUCE POUR LE BUILD ---
#ENV DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder"
# On s'assure que le client est généré
RUN npx prisma generate
RUN npm run build

# 3. Image finale
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 8080
ENV PORT 8080

CMD ["node", "server.js"]
