import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/";

export const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    // headers.set("ngrok-skip-browser-warning", "true");
    headers.set("Accept", "application/json");

    return headers;
  },
});
