import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";
import { LanguageProps } from "@/types";

export const LanguageApi = {
  async getLanguages() {
    return await api.get<LanguageProps[]>(`/v1${Routes.LANGUAGE}`);
  },
};
