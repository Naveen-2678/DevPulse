let prisma = null;

try {
  const { PrismaClient } = require('@prisma/client');
  prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });
} catch (err) {
  // Prisma is optional and falls back to in-memory persistence
  prisma = null;
}

// In-memory store fallback if database is not migrated yet
const memoryStore = {
  repositories: new Map(),
  snapshots: new Map(),
  bookmarks: new Set(['facebook/react', 'vercel/next.js']),
  reports: new Map(),
};

module.exports = {
  prisma,
  memoryStore,
};
