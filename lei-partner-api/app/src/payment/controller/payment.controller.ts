import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PaymentService } from '../service/payment.service';
import { Response } from 'express';
import { isClient } from 'src/auth/decorators/isClient.decorator';
import { PaymentEnum } from '../enums/payment.enum';

@Controller({
  path: 'payment',
})
@ApiTags('Payment Controller')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get()
  async getPaymentMethods() {
    return await this.paymentService.getPaymentMethods();
  }

  @Get('/check-vat')
  async checkVat(@Query() query) {
    return await this.paymentService.checkVat(query.vat);
  }

  @Get('/return')
  async onReturn(@Query() query, @Res() res: Response) {
    return await this.paymentService.onPaymentReturn(query['order-token'], res);
  }

  @Post('/change-payment-status/:status')
  async changePaymentStatus(
    @Query() status: PaymentEnum,
    @Body() body: { data: { orderId: string } },
    @Res() res: Response,
  ) {
    const response = await this.paymentService.changePaymentStatus(
      body.data.orderId,
      status,
      res,
    );

    return res.json(response);
  }

  @Post('/notify')
  @isClient()
  async handleNotification(
    @Body() body: any,
    @Param() param: any,
    @Headers() headers: any,
  ): Promise<Record<string, string>> {
    const { orderTrackingCode, orderStatus } = body;
    console.log(body, param, orderTrackingCode);

    console.log('headers', headers);

    if (orderTrackingCode) {
      this.paymentService.onNotificationReturn(orderTrackingCode);
    }

    return {
      message: 'Notification received',
      status: 'success',
      orderTrackingCode,
      orderStatus,
    };
  }
}
