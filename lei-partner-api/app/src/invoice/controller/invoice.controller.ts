import { Controller, Get, Post, Body, Param, Delete, NotFoundException } from '@nestjs/common';
import { InvoiceService } from '../service/invoice.service';
import { CreateInvoiceDto } from '../dto/create-invoice.dto';
import { Invoice } from '../entity/invoice.entity';

@Controller('invoices')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  // @Post()
  // async createInvoice(@Body() createInvoiceDto: CreateInvoiceDto): Promise<Invoice> {
    // return await this.invoiceService.createInvoice(createInvoiceDto);
  // }

  @Get()
  async getAllInvoices(): Promise<Invoice[]> {
    return await this.invoiceService.getAllInvoices();
  }

  @Get(':id')
  async getInvoiceById(@Param('id') id: string): Promise<Invoice> {
    return await this.invoiceService.getInvoiceById(id);
  }

  @Delete(':id')
  async deleteInvoice(@Param('id') id: string): Promise<void> {
    return await this.invoiceService.deleteInvoice(id);
  }
}