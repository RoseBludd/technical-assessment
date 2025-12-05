# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

## Local Development

```bash
# 1. Start database
docker-compose up -d

# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env
# Edit .env with your config

# 4. Run migrations
npm run migrate

# 5. Start server
npm run dev
```

Server: http://localhost:3000
API Docs: http://localhost:3000/api-docs

## Testing

```bash
npm test              # All tests
npm run test:unit     # Unit tests only
npm run test:integration  # Integration tests
```

## Production Build

```bash
npm run build         # Compile TypeScript
npm start            # Run production server
```

## Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT signing
- `PORT` - Server port (default: 3000)

Optional:
- `NODE_ENV` - Environment (development/production)
