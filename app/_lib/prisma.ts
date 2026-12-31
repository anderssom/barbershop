import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const createClient = () =>
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

export const db = globalForPrisma.prisma ?? createClient();

// evita criar múltiplas instâncias em dev/hot reload
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
