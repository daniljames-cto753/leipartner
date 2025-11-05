import {
  BadGatewayException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import axios from 'axios';
import { config } from 'dotenv';
import { Response } from 'express';
import { Repository } from 'typeorm';
import { Order } from '../../order/entity/order.entity';
import { PaymentConfigService } from '../config/payment-config.service';
import { PaymentEnum } from '../enums/payment.enum';
import { RapidLeiService } from '../../rapidLei/service/rapid-lei.service';
import { Lei } from '../../lei/entities/lei.entity';
import { NewLeiRegistrationDto } from '../../rapidLei/dto/new-lei-registration.dto';
import { OrderTypeEnum } from 'src/commons/enums/order-type.enum';
import { TransferLeiDto } from 'src/rapidLei/dto/transfer-lei.dto';
import { RenewLeiDto } from 'src/rapidLei/dto/renew-lei.dto';
import * as process from 'process';
import { MailService } from '../../mail/mail.service';
import { RapidLeiNotificationService } from 'src/rapid-lei-notification/services/rapid-lei-notification.service';
import { ReferralService } from '../../referral/service/referral.service';
import { ReferralUsageType } from '../../referral/entity/referral-usage.entity';
config();
@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly paymentConfigService: PaymentConfigService,
    private readonly jwtService: JwtService,
    private readonly eventEmitter: EventEmitter2,
    private readonly rapidLeiService: RapidLeiService,
    private readonly mailService: MailService,
    private readonly rapidLeiNotificationService: RapidLeiNotificationService,
    @InjectRepository(Lei) private readonly leiRepository: Repository<Lei>,
    private readonly referralService: ReferralService,
  ) {}

  async getPaymentMethods() {
    return await this.sendRequestToMontonio(
      this.paymentConfigService.montonioPaymentMethodUrl,
    );
  }

  async createOrder(data: any) {
    const payload = {
      merchantReference: data.merchantReference,
      returnUrl: this.paymentConfigService.paymentReturnUrl,
      notificationUrl: this.paymentConfigService.paymentNotificationUrl,
      currency: data.currency,
      grandTotal: data.grandTotal,
      locale: data.locale,
      billingAddress: data.billingAddress,
      shippingAddress: data.shippingAddress,
      lineItems: data.lineItems,
      payment: data.payment,
    };

    return await this.sendCreateOrderRequest(
      `${this.paymentConfigService.montonioUrl}/orders`,
      payload,
    );
  }

  private async generateToken(payload: any = null) {
    const jwtPayload = {
      accessKey: this.paymentConfigService.paymentAccessKey,
      ...payload,
    };
    return await this.jwtService.signAsync(jwtPayload, {
      privateKey: this.paymentConfigService.paymentSecretKey,
      algorithm: 'HS256',
    });
  }

  async sendCreateOrderRequest(url: string, payload: any) {
    const token = await this.generateToken(payload);

    const response = await axios.post(url, { data: token });
    return response.data;
  }

  async sendRequestToMontonio(url: string, payload: any = null) {
    let data: any = {};

    const token = await this.generateToken(payload);

    await axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
      .then((response) => {
        data = response.data;
      });
    return data;
  }

  async triggerPaymentReturnManually(
    orderId: string,
    status: string,
    res: Response,
  ) {
    try {
      const order = await this.orderRepository.findOne({
        where: { id: orderId },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      order.paymentStatus = status;

      await this.orderRepository.save(order);

      const payload = {
        merchantReference: order.id,
        accessKey: this.paymentConfigService.paymentAccessKey,
        paymentStatus: 'PAID',
      };

      const orderToken = this.jwtService.sign(payload, {
        secret: this.paymentConfigService.paymentSecretKey,
        expiresIn: '10m',
      });

      return await this.onPaymentReturn(orderToken, res, false);
    } catch (error) {
      throw new InternalServerErrorException('Error');
    }
  }

  async onPaymentReturn(
    orderToken: string,
    res: Response,
    shouldReturnRes: boolean = true,
  ) {
    try {
      const decoded = this.jwtService.verify(orderToken, {
        secret: this.paymentConfigService.paymentSecretKey,
      });

      if (
        decoded.paymentStatus === 'PAID' &&
        decoded.accessKey === this.paymentConfigService.paymentAccessKey
      ) {
        const order = await this.orderRepository.findOne({
          where: { id: decoded.merchantReference },
          relations: { lei: true, customer: true, invoice: true, item: true },
        });
        order.paymentStatus = PaymentEnum.PAID;
        let rapidLeiOrder;
        let leiData;

        switch (order.type) {
          case OrderTypeEnum.CREATE:
            leiData = new NewLeiRegistrationDto(order.lei);
            leiData.loaFile = order.lei?.loaFiles?.find((loaFile) => loaFile);
            rapidLeiOrder = await this.rapidLeiService.registerNewLeiCode(
              leiData,
            );
            break;

          case OrderTypeEnum.TRANSFER:
            leiData = new TransferLeiDto(order.lei);
            leiData.email = order.customer.email;
            leiData.phone = order.customer.phone;
            leiData.leiNumber = order.leiNumber;
            leiData.loaFile = order.lei?.loaFiles?.find((loaFile) => loaFile);
            rapidLeiOrder = await this.rapidLeiService.transferLeiCode(leiData);
            break;

          case OrderTypeEnum.RENEW:
            leiData = new RenewLeiDto(order);
            Object.assign(leiData, order.lei);
            leiData.loaFile = order.lei?.loaFiles?.find((loaFile) => loaFile);
            rapidLeiOrder = await this.rapidLeiService.renewLeiCode(leiData);
            break;
        }

        order.trackingId = rapidLeiOrder.orderTrackingCode;
        await this.orderRepository.save(order);
        shouldReturnRes &&
          (await this.mailService.sendOrderStatus(
            order.customer.email,
            order.lei,
            rapidLeiOrder?.orderStatus !== 'failure',
            order.locale,
          ));

        if (rapidLeiOrder?.orderStatus !== 'failure') {
          await this.mailService.sendInvoice(order.customer.email, order);
        }

        // Track referral usage after successful processing
        if (order.referralCode) {
          try {
            const usageType =
              order.type === OrderTypeEnum.CREATE
                ? ReferralUsageType.CREATE
                : order.type === OrderTypeEnum.RENEW
                ? ReferralUsageType.RENEW
                : ReferralUsageType.TRANSFER;
            await this.referralService.trackUsage(
              order.referralCode,
              usageType,
              order.leiNumber ?? '',
              order.lei?.companyName ?? '',
              order.customer.email,
              undefined,
              undefined,
              order.id,
            );
          } catch (e) {
            // non-blocking
            console.error('Referral tracking failed:', e);
          }
        }

        if (shouldReturnRes) {
          console.log(rapidLeiOrder);

          return res.redirect(
            `${process.env.FRONT_URL}/${
              order.locale
            }-${order.lei.legalJurisdiction.toLowerCase()}/payment/return?success=${
              rapidLeiOrder?.orderStatus === 'failure'
                ? 'false'
                : `true&temp=${order.id}`
            }`,
          );
        } else {
          return { status: 'success' };
        }
      }
    } catch (e) {
      console.error(e);
      if (shouldReturnRes) {
        return res.redirect(
          `${process.env.FRONT_URL}/en-ee/payment/return?success=false`,
        );
      } else {
        throw new BadGatewayException('Error');
      }
    }
  }

  async onNotificationReturn(trackingId: string) {
    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    await delay(15);
    const lei = await this.leiRepository.findOne({
      where: {
        order: {
          trackingId: trackingId,
        },
      },
      relations: ['order', 'customer'],
    });

    const data = await this.rapidLeiService.checkLeiOrder(trackingId);

    // to store notification responses as blackbox
    await this.rapidLeiNotificationService.create(data);

    if (data.orderStatus !== 'invalid_request') {
      await this.mailService.sendNoitification(
        lei.customer.email,
        {
          ...data,
          companyName: lei.companyName,
          companyNumber: lei.companyNumber,
          legalJurisdiction: lei.legalJurisdiction,
          name: lei.firstName,
          surname: lei.lastName,
          address: lei.companyAddress,
          years: lei.multiYearSupport,
          entityType: lei.entityType,
          type: lei.order.type,
          email: lei.customer.email,
          trackingId: lei.order.trackingId,
        },
        lei.order.locale,
      );

      if (data.orderStatus === 'stopped') {
        await this.orderRepository.delete({ trackingId });
        lei?.id && (await this.leiRepository.delete({ id: lei.id }));
      }
    }
  }

  async changePaymentStatus(
    orderId: string,
    status: PaymentEnum = PaymentEnum.PAID,
    res: Response,
  ) {
    return this.triggerPaymentReturnManually(orderId, status, res);
  }

  async checkVat(vat: string) {
    const token = this.paymentConfigService.checkVatToken;
    return await this.sendRequestToMontonio(
      `${this.paymentConfigService.checkVatUrl}?vat_number=${vat}&apikey=${token}`,
    );
  }
}
