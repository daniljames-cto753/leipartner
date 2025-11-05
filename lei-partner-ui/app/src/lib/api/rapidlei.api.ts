import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";

export type CountryJurisdictionsProps = {
  jurisdiction: string;
  confidenceLevel: string;
};
export type GetJurisdictionsResponse = {
  countries: CountryJurisdictionsProps[];
  states: [];
};

export type PreSubmissionDto = {
  keyword: string;
  legalJurisdiction: string;
};
export type SearchItemProps = {
  companyId: string;
  companyName: string;
  companyNumber: string;
  legalJurisdiction: string;
  leiNumber?: string;
};
export type PostPreSubmissionResponse = {
  searchStatus: string;
  searchId: string;
  searchResultsCount: number;
  searchResults: SearchItemProps[];
};
export const RapidleiApi = {
  async getJurisdictions() {
    return await api.get<GetJurisdictionsResponse>(
      `${Routes.RAPIDLEI}/jurisdictions`
    );
  },
  async postPreSubmission(data: PreSubmissionDto) {
    return await api.post<PostPreSubmissionResponse>(
      `${Routes.RAPIDLEI}/pre-submission`,
      data
    );
  },

  async getIsRenewable(lei: string) {
    return await api.get(`${Routes.RAPIDLEI}/is-renewable/${lei}`);
  },
};
