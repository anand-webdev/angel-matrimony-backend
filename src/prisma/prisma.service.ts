import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { Pool } = require('pg');

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private pool: any;
  private client: PrismaClient;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    const adapter = new PrismaPg(this.pool);
    this.client = new PrismaClient({ adapter });
  }

  get db() {
    return this.client;
  }

  // Proxy common Prisma models for convenience
  get user() {
    return this.client.user;
  }

  get profile() {
    return this.client.profile;
  }

  async onModuleInit() {
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
    await this.pool.end();
  }
}
