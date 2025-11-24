import type { PrismaClient } from "@/generated/prisma/client";

declare global {
   
  var prisma: PrismaClient | undefined;
}

let prismaClient: PrismaClient;

if (process.env.NODE_ENV === "production") {
  // In production, import dynamically
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaClient: PC } = require("@/generated/prisma/client");
  prismaClient = new PC();
} else {
  // In development, reuse the connection
  if (!global.prisma) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaClient: PC } = require("@/generated/prisma/client");
    global.prisma = new PC();
  }
  prismaClient = global.prisma!;
}

export const prisma = prismaClient;
