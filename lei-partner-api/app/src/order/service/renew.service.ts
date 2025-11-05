import { BadRequestException, Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { MailService } from 'src/mail/mail.service';
import { OrderService } from 'src/order/service/order.service';
import { Order } from '../entity/order.entity';
import { LanguageEnum } from 'src/commons/enums/language.enum';

@Injectable()
export class RenewalService {
  constructor(
    private orderService: OrderService,
    private mailService: MailService,
  ) {}

  @Cron('0 0 * * *')
  async handleCron() {
    const orders = await this.orderService.getRenewOrders();
    orders.forEach((order) => this.checkAndSendRenewalReminder(order));
  }

  sendReminderEmail(
    order: Order,
    locale: 'en' | 'et',
    renewalDuration: number,
  ) {
    const { customer, lei } = order;

    try {
      this.mailService.sendRenewalReminder(
        customer.email,
        lei.companyName,
        `${lei.firstName} ${lei.lastName}`,
        order.leiNumber,
        renewalDuration,
        locale,
      );
    } catch (error) {
      throw new BadRequestException('Something went wrong');
    }
  }

  isTodayLessThan3DaysBefore(date: Date): boolean {
    const today = new Date();
    const threeDaysBefore = new Date(date);

    threeDaysBefore.setDate(threeDaysBefore.getDate() - 3);

    return today >= threeDaysBefore && today <= date;
  }

  checkAndSendRenewalReminder(order: Order) {
    const today = new Date();
    const renewalDate = new Date(order.renewalDate);

    const daysBeforeRenewal = this.getDaysBetween(today, renewalDate);

    if (daysBeforeRenewal === 60) {
      this.sendReminderEmail(order, order.locale, 60);
    } else if (daysBeforeRenewal === 30) {
      this.sendReminderEmail(order, order.locale, 30);
    } else if (daysBeforeRenewal === 1) {
      this.sendReminderEmail(order, order.locale, 1);
    }
  }

  getDaysBetween(date1: Date, date2: Date): number {
    const oneDay = 24 * 60 * 60 * 1000;
    const diffInTime = date2.getTime() - date1.getTime();
    return Math.ceil(diffInTime / oneDay);
  }
}
