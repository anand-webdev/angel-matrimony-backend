import type { PrismaConfig } from "prisma";
import { config } from "dotenv";

config(); // loads .env before Prisma reads process.env

export default {
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL ?? "postgresql://user:password@localhost:5432/angelnadar",
  },
} satisfies PrismaConfig;
