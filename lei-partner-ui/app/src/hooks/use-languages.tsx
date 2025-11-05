import { useContext } from "react";
import { LanguageContext } from "@/components/providers/language-provider";

export function useLanguages() {
  return useContext(LanguageContext);
}
