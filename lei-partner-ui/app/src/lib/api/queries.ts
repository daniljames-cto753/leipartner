import { useQuery } from "@tanstack/react-query";
import { CategoryApi } from "@/lib/api/category.api";
import { LanguageApi } from "@/lib/api/language.api";
import { RapidleiApi } from "@/lib/api/rapidlei.api";
import { GleifApi } from "@/lib/api/gleif.api";
import { PageTranslationApi } from "@/lib/api/page-translation.api";
import { BlogApi } from "./blog.api";
import { PaymentApi } from "./payment.api";

export function useGetCategoriesWithItems({
  languageCode,
  enabled,
}: {
  languageCode: string;
  enabled?: boolean;
}) {
  return useQuery({
    queryKey: ["categories-with-items", languageCode],
    queryFn: () => CategoryApi.getCategoriesWithItems(languageCode),
    enabled,
  });
}

export function useGetLanguages() {
  return useQuery({
    queryKey: ["languages"],
    queryFn: LanguageApi.getLanguages,
  });
}

export function useGetPreSubmissions({
  searchValue,
  enabled,
}: {
  searchValue: string;
  enabled: boolean;
}) {
  return useQuery({
    queryFn: () =>
      RapidleiApi.postPreSubmission({
        keyword: searchValue,
        legalJurisdiction: "GB",
      }),
    queryKey: ["rapid-lei-search", searchValue],
    enabled,
  });
}

export function useGetPaymentMethods() {
  return useQuery({
    queryKey: ["payment-methods"],
    queryFn: PaymentApi.getPaymentMethods,
  });
}

export function useGetGleifById({
  id,
  enabled,
}: {
  id: string;
  enabled: boolean;
}) {
  return useQuery({
    queryKey: ["gleif", id],
    queryFn: () => GleifApi.getById(id),
    enabled,
  });
}

export function useGetPageTranslation({
  name,
  languageCode,
  enabled,
}: {
  name: string;
  languageCode: string;
  enabled: boolean;
}) {
  return useQuery({
    queryKey: ["page-translation", languageCode],
    queryFn: () =>
      PageTranslationApi.getPageTranslation({ name, languageCode }),
    enabled,
  });
}
export function useGetLatestGleif() {
  return useQuery({
    queryKey: ["gleif-latest"],
    queryFn: () => GleifApi.getRecent(),
  });
}

export function useGetRecent30DaysGleif() {
  return useQuery({
    queryKey: ["gleif-latest-30-days"],
    queryFn: () => GleifApi.getRecent30Days(),
  });
}

// BLOG
export function useGetBlogsQuery(lang: string | null) {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: () => BlogApi.getBlogs(lang),
    enabled: !!lang,
  });
}

export function useGetBlogQuery({
  slug,
  lang,
}: {
  slug: string;
  lang: string | null;
}) {
  return useQuery({
    queryKey: ["blog", slug],
    queryFn: () => BlogApi.getBlog(slug, lang),
    enabled: !!lang,
  });
}

export function useCheckVat(vatNumber: string, enabled?: boolean) {
  return useQuery({
    queryKey: ["check-vat", vatNumber],
    queryFn: () => PaymentApi.checkVat(vatNumber),
    enabled,
  });
}
