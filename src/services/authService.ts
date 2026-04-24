import { splitApi } from "@/redux/api/splitApi";

type Credentials = { email: string; password: string };
type RegisterDto = { name: string; email: string; password: string };
type ForgetPasswordDto = { email: string };
type VerifyOTPDto = { id: string; otp: string; email: string };
type ResendOTPDto = { id: string; type: string };
type ResetPasswordDto = { id: string; password: string; token: string };

export const authService = splitApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<any, Credentials>({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    register: builder.mutation<any, RegisterDto>({
      query: (data) => ({ url: "auth/signup", method: "POST", body: data }),
    }),

    logout: builder.mutation<any, void>({
      query: () => ({
        url: "auth/logout",
        method: "POST",
        credentials: "include",
      }),
    }),

    getProfile: builder.query<any, void>({
      query: () => ({ url: "auth/me" }),
    }),

    forgetPassword: builder.mutation<any, ForgetPasswordDto>({
      query: (data) => ({
        url: "auth/forgot",
        method: "POST",
        body: data,
      }),
    }),

    verifyOTP: builder.mutation<any, any>({
      query: ({ id, otp }) => ({
        url: `auth/verify/${id}`,
        method: "POST",
        body: { otp },
      }),
    }),
    resendOTP: builder.mutation<any, ResendOTPDto>({
      query: ({ id, type }) => ({
        url: `auth/resendOTP/${id}`,
        method: "POST",
        body: { type },
      }),
    }),
    resetPassword: builder.mutation<any, ResetPasswordDto>({
      query: ({ id, password, token }) => ({
        url: `auth/reset/${id}`,
        method: "POST",
        body: { password },
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useLoginMutation,
  useRegisterMutation,
  // useRefreshMutation,
  useLogoutMutation,
  useGetProfileQuery,
  useForgetPasswordMutation,
  useVerifyOTPMutation,
  useResetPasswordMutation,
  useResendOTPMutation,
} = authService;
