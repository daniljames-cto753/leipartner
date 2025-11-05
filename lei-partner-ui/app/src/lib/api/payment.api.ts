import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";

export type PaymentInitiationMethodType = {
  code: string;
  logoUrl: string;
  name: string;
  supportedCurrencies: string[];
  uiPosition: number;
};
export type PaymentInitiationType = {
  paymentMethods: PaymentInitiationMethodType[];
  supportedCurrencies: string[];
};
export type PaymentMethodResponse = {
  name: string;
  uuid: string;
  paymentMethods: {
    blik: {
      logoUrl: string;
      processor: string;
    };
    bnpl: {
      logoUrl: string;
      processor: string;
    };
    cardPayments: {
      logoUrl: string;
      processor: string;
    };
    hirePurchase: {
      logoUrl: string;
      processor: string;
    };
    paymentInitiation: {
      processor: string;
      setup: Record<string, PaymentInitiationType>;
    };
  };
};

export type CheckVatResponse = {
  checksum_valid: boolean;
  country_code: string;
  format_valid: boolean;
  registration_info: {
    is_registered: boolean;
    name: string;
    address: string;
    address_parts: null;
    checked_at: string;
    registration_info_history: any[];
  };
  vat_number: string;
};

export const PaymentApi = {
  async getPaymentMethods() {
    return await api.get<PaymentMethodResponse>(`${Routes.PAYMENT}`);
  },
  async checkVat(vatNumber: string) {
    return await api.get<CheckVatResponse>(`${Routes.CHECK_VAT}?vat=${vatNumber}`);
  },
};