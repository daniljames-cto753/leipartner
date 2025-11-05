import api from ".";
import { Routes } from "./routes";

export interface ContactUsDto {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export const ContactApi = {
  async postContact(data: ContactUsDto) {
    return await api.post(`/v1${Routes.CONTACT}`, data);
  },
};
