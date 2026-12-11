import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module.js';
import { PrismaService } from './prisma-service/prisma-service.service.js';

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
