import { useContext } from "react";
import { TranslationContext } from "@/components/providers/translation-provider";

export function useTranslation() {
  return useContext(TranslationContext);
}
