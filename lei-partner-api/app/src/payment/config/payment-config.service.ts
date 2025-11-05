import { BadRequestException, Injectable } from '@nestjs/common';
import { config } from 'dotenv';
import * as process from 'process';

config();
@Injectable()
export class PaymentConfigService {
  get paymentAccessKey(): string {
    if (process.env.PAYMENT_ACCESS_KEY === '') {
      throw new BadRequestException('Access Key Not Found');
    }
    return process.env.PAYMENT_ACCESS_KEY;
  }

  get paymentSecretKey(): string {
    if (process.env.PAYMENT_SECRET_KEY === '') {
      throw new BadRequestException('Secret Key Not Found');
    }
    return process.env.PAYMENT_SECRET_KEY;
  }

  get montonioPaymentMethodUrl(): string {
    return `${this.montonioUrl}/stores/payment-methods`;
  }

  get montonioUrl(): string {
    if (process.env.PAYMENT_URL === '') {
      throw new BadRequestException('Payment Url Not Found');
    }
    return process.env.PAYMENT_URL;
  }

  get paymentReturnUrl(): string{
    if(process.env.PAYMENT_RETURN_URL === ''){
      throw new BadRequestException('Payment Return Url Not Found');
    }
    return process.env.PAYMENT_RETURN_URL
  }

  get paymentNotificationUrl(): string{
    if(process.env.PAYMENT_NOTIFICATION_URL === ''){
      throw new BadRequestException('Payment Notification Url Not Found');
    }
    return process.env.PAYMENT_NOTIFICATION_URL;
  }

  get checkVatUrl(): string {
    if (process.env.CHECK_VAT_URL === '') {
      throw new BadRequestException('Check Vat Url Not Found');
    }
    return process.env.CHECK_VAT_URL;
  }

  get checkVatToken(): string {
    if (process.env.CHECK_VAT_TOKEN === '') {
      throw new BadRequestException('Check Vat Token Not Found');
    }
    return process.env.CHECK_VAT_TOKEN;
  }
}
