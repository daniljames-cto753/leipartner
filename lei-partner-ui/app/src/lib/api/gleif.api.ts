import api from "@/lib/api/index";
import { Routes } from "@/lib/api/routes";
import axios from "axios";

export type GleifItemTypes = "ISSUED" | "LAPSED";

export interface GetGleifResponse {
  data: {
    attributes: {
      lei: string;
      entity: {
        category: string;
        jurisdiction: string;
        creationDate: string;
        legalAddress: {
          language: string;
          addressLines: string[];
          city: string;
          country: string;
          postalCode: string;
          region: string;
        };
        headquartersAddress: {
          addressLines: string[];
          addressNumber: string;
          city: string;
          country: string;
          language: string;
          postalCode: string;
          region: string;
        };
        legalForm: {
          id: string;
        };
        legalName: {
          language: string;
          name: string;
        };
        registeredAs: string;
        registeredAt: {
          id: string;
        };
        status: string;
      };
      registration: {
        corroborationLevel: string;
        initialRegistrationDate: string;
        lastUpdateDate: string;
        managingLou: string;
        nextRenewalDate: string;
        status: GleifItemTypes;
        validatedAs: string;
        validatedAt: {
          id: string;
        };
      };
    };
    relationships: {
      "lei-issuer": {
        links: {
          related: string;
        };
      };
    };
    id: string;
    type: string;
  };
}

export type GlobalCompanySearchItemProps = {
  company_id: string;
  legal_address: string;
  name: string;
  reg_code: string;
  status: string;
  url: string;
  zip_code: string;
};
export interface GleifSearchItemProps {
  name: string;
  lei: string;
  registration: {
    initialRegistrationDate: string;
    status: GleifItemTypes;
    nextRenewalDate: string;
  };
}
export const GleifApi = {
  async search(q: string, locale: string) {
    return await api.get<GleifSearchItemProps[]>(
      `/v1${Routes.GLEIF}/search/${locale}`,
      {
        params: {
          q: q,
        },
      }
    );
  },
  async globalCompanySearch(q: string, locale: string) {
    return await api.get<GlobalCompanySearchItemProps[]>(
      `/v1${Routes.GLEIF}/v2/${locale}/search`,
      {
        params: {
          q,
        },
      }
    );
  },
  async getRecentRegistrations() {
    return await api.get(`/v1${Routes.GLEIF}}`);
  },
  async getById(id: string) {
    return await api.get<GetGleifResponse>(`/v1${Routes.GLEIF}/${id}`);
  },
  async getRecent() {
    return await api.get(`/v1/statistics`);
  },
  async getRecent30Days() {
    const currentDate = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(currentDate.getDate() - 30);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const formattedDate = sevenDaysAgo.toISOString();
    return await axios.get(
      `https://api.gleif.org/api/v1/lei-records/?filter[registration.initialRegistrationDate]=>=${formattedDate}&&filter[entity.legalAddress.country]=EE`
    );
  },

  async getCompanyByCompanyId(id: string[]) {
    return await axios.get(
      `https://api.gleif.org/api/v1/lei-records?filter[entity.registeredAs]=${id.join(
        ","
      )}`
    );
  },
};
