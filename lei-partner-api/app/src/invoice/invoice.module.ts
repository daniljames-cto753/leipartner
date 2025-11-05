import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoiceService } from './service/invoice.service';
import { InvoiceController } from './controller/invoice.controller';
import { Invoice } from './entity/invoice.entity';
import { Item } from '../item/entities/item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Invoice, Item])], // Add entities here
  controllers: [InvoiceController],
  providers: [InvoiceService],
  exports: [InvoiceService], // Export if other modules need it
})
export class InvoiceModule {}
