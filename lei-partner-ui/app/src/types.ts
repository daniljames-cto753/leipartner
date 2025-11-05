import { SearchItemProps } from "@/lib/api/rapidlei.api";

export type LanguageProps = {
  code: string;
  id: string;
  name: string;
};

export type CountryProps = {
  code: string;
  id: string;
  name: string;
  possibleLanguages: LanguageProps["code"][];
  languages: LanguageProps["code"][];
  defaultLanguage: LanguageProps["code"];
};

export type LeiFormProps = {
  type: "transfer" | "new" | "renew";
  data: SearchItemProps | null;
  isOpen: boolean;
};
