import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";

export type LeiDto = {
  itemId: string;
  companyName: string;
  companyNumber: string;
  referralCode?: string;
  searchId?: string | null;
  companyId?: string | null;
  leiNumber: string;
  legalJurisdiction: string;
  firstName: string;
  lastName: string;
  isLevel2DataAvailable: boolean;
  reportingExceptionReason: string;
  multiYearSupport: number;
  entityType: string;
  userComments?: string | null;
  phone?: string;
  status?: string | null;
  email: string;
  isLevel1DataSame?: boolean;
  fastTrack?: boolean;
  autoRenew?: boolean;
  loaFile?: { fileName: string; fileData: string };
  billingAddress?: {
    firstName: string;
    lastName: string;
    email: string;
    addressLine1: string;
    locality: string;
    region: string;
    country: string;
    postalCode: string;
  };
  shippingAddress?: {
    firstName: string;
    lastName: string;
    email: string;
    addressLine1: string;
    locality: string;
    region: string;
    country: string;
    postalCode: string;
  };
  payment: {
    method: string;
    currency: string;
    amount: number;
    methodOptions?: {
      paymentDescription: string;
      preferredCountry: string;
      preferredProvider: string | null;
    } | null;
  };
};
export const LeiApi = {
  async createLei(data: LeiDto) {
    return await api.post(`/v1${Routes.LEI}`, data);
  },
  async renewLei(data: Partial<LeiDto>) {
    return await api.post(`/v1${Routes.LEI}/renew`, data);
  },

  async transferLei(data: LeiDto) {
    return await api.post(`/v1${Routes.LEI}/transfer`, data);
  },

  async checkLei(id: string) {
    return await api.get(`/v1${Routes.LEI}/check/${id}`);
  },

  async sendAgreement(
    file: any,
    type: "internal" | "external",
    leiNumber: string,
    to: string
  ) {
    return await api.post(`/v1${Routes.LEI}/agreement`, file, {
      params: { type, lei: leiNumber, to },
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  async confirmLei({
    trackingId,
    type,
  }: {
    trackingId: string;
    type: "true" | "false";
  }) {
    return await api.put(`/v1${Routes.LEI}/confirmation/${trackingId}/${type}`);
  },
};
