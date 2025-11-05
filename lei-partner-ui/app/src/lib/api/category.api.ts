import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";
import { LanguageProps } from "@/types";

export type CategoryItemLocaleProps = {
  id: string;
  description: string;
  language: LanguageProps;
};
export type CategoryItemProps = {
  id: string;
  duration: number;
  isBestSeller: boolean;
  priceByYear: number;
  totalPrice: number;
  locales: CategoryItemLocaleProps[];
};
export type CategoryLocaleProps = {
  id: string;
  name: string;
  language: LanguageProps;
};
export type CategoryProps = {
  id: string;
  items: CategoryItemProps[];
  locales: CategoryLocaleProps[];
};
export type GetCategoriesWithItemsResponse = CategoryProps[];
export const CategoryApi = {
  async getCategoriesWithItems(languageCode: string) {
    return await api.get<CategoryProps[]>(`/v1${Routes.CATEGORY}`, {
      params: {
        languageCode,
      },
    });
  },
};
