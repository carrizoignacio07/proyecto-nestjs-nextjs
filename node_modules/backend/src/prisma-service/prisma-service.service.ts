import { Injectable, OnModuleInit } from '@nestjs/common';
import { db } from '../prisma/db.js';

@Injectable()
export class PrismaService implements OnModuleInit {
  async onModuleInit() {
    await db.connect();
  }
}
