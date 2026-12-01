// lib/prisma.js — server only, never import from a client component.
// Phase 2: Supabase PostgreSQL + Prisma. Phase 1 does not use this file;
// the app runs on local mock JSON in data/schemes.json instead.
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
