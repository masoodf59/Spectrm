import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";
import { userLogout } from "../slices/authSlice";

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error && (result as any).error.status === 401) {
    const refreshResult = await baseQuery(
      { url: "auth/me", method: "GET" },
      api,
      { ...extraOptions, credentials: "include" },
    );
    if (refreshResult.data && (refreshResult.data as any).accessToken) {
      result = await baseQuery(args, api, extraOptions);
    } else {
    }
  }
  return result;
};

export const splitApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth as any,
  endpoints: () => ({}),
  tagTypes: [],
});
