import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from '../entity/invoice.entity';
import { Order } from 'src/order/entity/order.entity';
import { isNumber } from 'class-validator';

@Injectable()
export class InvoiceService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  // Generate the next invoice number
  async generateInvoiceNumber(): Promise<string> {
    const lastInvoice = await this.invoiceRepository.findOne({
      where: {},
      order: { createdAt: 'DESC' },
    });

    let nextNumber = 1;
    if (lastInvoice && lastInvoice.invoiceNumber) {
      const lastNumber = parseInt(
        lastInvoice.invoiceNumber.replace('LP', ''),
        10,
      );
      if (!isNaN(lastNumber)) {
        nextNumber = lastNumber + 1;
      }
    }

    return `LP${String(nextNumber).padStart(6, '0')}`;
  }

  // Create a new invoice
  async createInvoice(order: Order, fastTrack: boolean): Promise<Invoice> {
    const item = order.item;
    const invoiceNumber = await this.generateInvoiceNumber();

    console.log(order);

    // Calculate invoice details
    const fastTrackFee = fastTrack ? 15 : 0;
    const totalAmount = item.totalPrice;
    const vatPercentage = isNumber(order.vat) ? order.vat : 24;
    const vatAmount = (totalAmount * vatPercentage) / 100;
    const grandTotal = totalAmount + vatAmount + fastTrackFee;

    // Create the invoice
    const invoice = this.invoiceRepository.create({
      invoiceNumber,
      totalAmount,
      vatPercentage,
      vatAmount,
      grandTotal,
      fastTrackFee,
      order,
    });

    return await this.invoiceRepository.save(invoice);
  }

  // Soft delete an invoice by ID
  async deleteInvoice(id: string): Promise<void> {
    const result = await this.invoiceRepository.softDelete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }
  }

  // Restore a soft-deleted invoice by ID
  async restoreInvoice(id: string): Promise<void> {
    const result = await this.invoiceRepository.restore(id);

    if (result.affected === 0) {
      throw new NotFoundException(
        `Invoice with ID ${id} not found or not soft-deleted`,
      );
    }
  }

  // Get all invoices (including soft-deleted ones)
  async getAllInvoices(withDeleted: boolean = false): Promise<Invoice[]> {
    return await this.invoiceRepository.find({
      withDeleted, // Include soft-deleted records if `withDeleted` is true
      relations: ['order', 'order.item', 'order.customer'], // Include nested relations
    });
  }

  // Get one invoice by ID (including soft-deleted ones)
  async getInvoiceById(
    id: string,
    withDeleted: boolean = false,
  ): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { id },
      withDeleted, // Include soft-deleted records if `withDeleted` is true
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }

    return invoice;
  }
}
