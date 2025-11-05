import api from "@/lib/api";
import { Routes } from "@/lib/api/routes";

export const PageTranslationApi = {
  async getPageTranslation({
    name,
    languageCode,
  }: {
    name: string;
    languageCode: string;
  }) {
    return await api.get(`/v1${Routes.PAGE_TRANSLATION}`, {
      params: {
        name,
        languageCode,
      },
    });
  },
};
