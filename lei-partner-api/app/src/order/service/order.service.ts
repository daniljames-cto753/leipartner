import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, IsNull, Not, Repository } from 'typeorm';
import { ItemService } from '../../item/service/item.service';
import { PaymentEnum } from '../../payment/enums/payment.enum';
import { NewOrderDto } from '../dto/new-order-dto';
import { Order } from '../entity/order.entity';
import { OrderTypeEnum } from 'src/commons/enums/order-type.enum';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly itemService: ItemService,
  ) {}

  async createNewOrder(
    newOrder: NewOrderDto,
    entityManager: EntityManager = null,
    locale?: 'et' | 'en',
  ) {
    const item = newOrder.item
      ? await this.itemService.findById(newOrder.item)
      : null;

    const now = new Date();

    const renewalDate =
      newOrder.autoRenew && item
        ? new Date(now.setFullYear(now.getFullYear() + item.duration))
        : null;

    const order = this.orderRepository.create({
      lei: newOrder.lei,
      customer: newOrder.customer,
      item: item,
      paymentStatus:
        newOrder.orderType === OrderTypeEnum.TRANSFER
          ? PaymentEnum.NOT_PAID
          : PaymentEnum.PENDING,
      type: newOrder.orderType,
      leiNumber: newOrder.leiNumber,
      referralCode: newOrder.referralCode,
      renewalDate: renewalDate,
      locale: locale ?? 'en',
      vat: newOrder.vat,
    });
    if (entityManager) {
      return await entityManager.save(order);
    }
    return await this.orderRepository.save(order);
  }

  async getOrder(orderId: string) {
    return await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['invoice', 'customer', 'item'],
    });
  }

  async getOrderByTrackingId(trackingId: string) {
    return await this.orderRepository.findOne({
      where: { trackingId: trackingId },
      relations: ['customer'],
    });
  }

  async getOrders() {
    return this.orderRepository.find();
  }

  async getOrdersWithCustomer() {
    return this.orderRepository.find({ relations: ['customer', 'invoice'] });
  }

  async getRenewOrders() {
    return this.orderRepository.find({
      where: {
        renewalDate: Not(IsNull()),
        type: In([OrderTypeEnum.CREATE, OrderTypeEnum.RENEW]),
      },
      relations: ['customer'],
    });
  }
}
