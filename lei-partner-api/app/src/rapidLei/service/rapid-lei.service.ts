import { Injectable } from '@nestjs/common';
import axios, { Method } from 'axios';
import { RapidLeiConfigService } from '../config/rapid-lei-config.service';
import { AddCommentToLeiDto } from '../dto/add-comment-to-lei.dto';
import { NewLeiRegistrationDto } from '../dto/new-lei-registration.dto';
import { PreSubmissionDto } from '../dto/pre-submission.dto';
import { RapidLeiEndpointEnum } from '../enum/rapid-lei-endpoint.enum';
import { TransferLeiDto } from '../dto/transfer-lei.dto';
import { RenewLeiDto } from '../dto/renew-lei.dto';
import { PaymentConfigService } from 'src/payment/config/payment-config.service';
import { ReferralService } from '../../referral/service/referral.service';
import { ReferralUsageType } from '../../referral/entity/referral-usage.entity';

@Injectable()
export class RapidLeiService {
  constructor(
    private readonly rapidLeiConfigService: RapidLeiConfigService,
    private readonly paymentConfigService: PaymentConfigService,
    private readonly referralService: ReferralService,
  ) {}

  private async makeRequest(url: string, method: Method, data?: any) {
    try {
      const response = await axios({
        method,
        url: `${this.rapidLeiConfigService.rapidLeiUrl}/${url}`,
        data,
        headers: {
          Authorization: await this.rapidLeiConfigService.authToken(),
          Accept: 'application/json',
        },
      });

      return response.data;
    } catch (error) {
      return error?.response?.data;
    }
  }

  private async trackReferralUsage(
    referralCode: string | undefined,
    usageType: ReferralUsageType,
    leiNumber: string,
    companyName: string,
    userEmail: string,
    requestData?: Record<string, any>,
    orderId?: string,
  ) {
    if (referralCode) {
      try {
        await this.referralService.trackUsage(
          referralCode,
          usageType,
          leiNumber,
          companyName,
          userEmail,
          requestData,
          undefined, // ipAddress
          undefined, // userAgent
          orderId,
        );
      } catch (error) {
        // Log error but don't fail the main request
        console.error('Failed to track referral usage:', error);
      }
    }
  }

  async getUserInformation() {
    return this.makeRequest(RapidLeiEndpointEnum.UserInfo, 'get');
  }

  async getJurisdictions() {
    return this.makeRequest(RapidLeiEndpointEnum.Jurisdictions, 'get');
  }

  async preSubmission(data: PreSubmissionDto) {
    return this.makeRequest(RapidLeiEndpointEnum.SearchByKeyword, 'post', data);
  }

  async registerNewLeiCode(data: NewLeiRegistrationDto) {
    const response = await this.makeRequest(RapidLeiEndpointEnum.CreateLeiOrder, 'post', {
      ...data,
      notificationUrl: this.paymentConfigService.paymentNotificationUrl,
    });

    // Track referral usage if code is provided
    if (data.referralCode) {
      await this.trackReferralUsage(
        data.referralCode,
        ReferralUsageType.CREATE,
        data.companyNumber, // Using company number as LEI number for new registrations
        data.companyName,
        `${data.firstName} ${data.lastName}`,
        { ...data, notificationUrl: this.paymentConfigService.paymentNotificationUrl },
        response?.trackingId, // Use tracking ID as order reference
      );
    }

    return response;
  }

  async transferLeiCode(data: TransferLeiDto) {
    const response = await this.makeRequest(RapidLeiEndpointEnum.TransferLei, 'post', {
      ...data,
      notificationUrl: this.paymentConfigService.paymentNotificationUrl,
    });

    // Track referral usage if code is provided
    if (data.referralCode) {
      await this.trackReferralUsage(
        data.referralCode,
        ReferralUsageType.TRANSFER,
        data.leiNumber,
        data.companyName,
        data.email,
        { ...data, notificationUrl: this.paymentConfigService.paymentNotificationUrl },
        response?.trackingId, // Use tracking ID as order reference
      );
    }

    return response;
  }

  async renewLeiCode(data: RenewLeiDto) {
    const response = await this.makeRequest(RapidLeiEndpointEnum.RenewLei, 'post', {
      ...data,
      notificationUrl: this.paymentConfigService.paymentNotificationUrl,
    });

    // Track referral usage if code is provided
    if (data.referralCode) {
      await this.trackReferralUsage(
        data.referralCode,
        ReferralUsageType.RENEW,
        data.leiNumber,
        data.companyName,
        data.email,
        { ...data, notificationUrl: this.paymentConfigService.paymentNotificationUrl },
        response?.trackingId, // Use tracking ID as order reference
      );
    }

    return response;
  }

  async addCommentToLeiCode(data: AddCommentToLeiDto) {
    return this.makeRequest(
      RapidLeiEndpointEnum.AddCommentToOrder,
      'post',
      data,
    );
  }

  async checkLeiOrder(trackingId: string) {
    return this.makeRequest(
      RapidLeiEndpointEnum.CheckOrder + trackingId + '/status',
      'get',
    );
  }

  async confirm(trackingId: string, type: 'true' | 'false') {
    return this.makeRequest(
      RapidLeiEndpointEnum.CheckOrder + trackingId + '/confirmation/' + type,
      'put',
    );
  }

  async getRenewableLeis(lei: string) {
    const leis = await this.makeRequest(
      RapidLeiEndpointEnum.Level1Data + `/${lei}`,
      'get',
    );

    return leis;
  }
}
