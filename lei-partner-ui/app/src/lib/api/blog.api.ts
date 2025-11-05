import api from ".";
import { Routes } from "./routes";

export const BlogApi = {
  async getBlogs(lang: string | null) {
    return await api.get(`/v1${Routes.BLOG}`, {
      params: { languageCode: lang },
    });
  },
  async getBlog(slug: string, lang: string | null) {
    return await api.get(`/v1${Routes.BLOG}/${slug}`, {
      params: { languageCode: lang },
    });
  },
};
