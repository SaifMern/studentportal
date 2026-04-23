import { PrismaClient } from "@prisma/client";

const globalForPrisma = global;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient(); // ✅ SIMPLE AGAIN

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}