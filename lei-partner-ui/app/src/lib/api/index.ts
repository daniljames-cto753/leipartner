import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

const api = axios.create({
  // @ts-ignore
  // baseURL: backendUrl ?? "https://lei-partner-api.onrender.com",
  baseURL: backendUrl ?? "http://localhost:4000",
  // baseURL: backendUrl ?? "https://api.leipartner.com",
});

export default api;
