import { splitApi } from "@/redux/api/splitApi";

type childDetailCredentials = {
  id?: string;
};
export const parentService = splitApi.injectEndpoints({
  endpoints: (builder) => ({
    getParentDashboardStats: builder.query<any, any>({
      query: ({ id }) => ({
        url: `parent/dashboard/${id}`,
      }),
    }),
    getParentUpCommingSessions: builder.query<any, any>({
      query: ({ id }) => ({
        url: `parent/upcoming-sessions/${id}`,
      }),
    }),
    getCurrentGoalsandProgress: builder.query<any, any>({
      query: ({ id }) => ({
        url: `parent/goals/${id}`,
      }),
    }),
    getGoalsByCategory: builder.query<any, any>({
      query: ({ id }) => ({
        url: `parent/goals-by-category/${id}`,
      }),
    }),

    getAllChildrenOfParent: builder.query<any, void>({
      query: () => ({
        url: "parent/children",
      }),
    }),
    getParentChildDetail: builder.query<any, childDetailCredentials>({
      query: ({ id }) => ({
        url: `parent/child/${id}`,
      }),
    }),
    getParentChildDocuments: builder.query<any, childDetailCredentials>({
      query: ({ id }) => ({
        url: `parent/child/${id}/documents`,
      }),
    }),
    getChildProgress: builder.query<any, any>({
      query: ({ id }) => ({
        url: `parent/chart-data/${id}`,
      }),
    }),
    getParentBillingSummary: builder.query<any, void>({
      query: () => ({
        url: `parent/billing-summary`,
      }),
    }),
    getParentInvoicesList: builder.query<any, void>({
      query: () => ({
        url: `parent/invoices`,
      }),
    }),
    getParentDueInvoicesList: builder.query<any, void>({
      query: () => ({
        url: `invoice/all-due-invoices`,
      }),
    }),
    getParentPayementHistory: builder.query<any, void>({
      query: () => ({
        url: `parent/payment-history`,
      }),
    }),
    getParentNotificationSettings: builder.query<any, void>({
      query: () => ({
        url: `parent/notification-settings`,
      }),
    }),
    getParentChildRecentUpdates: builder.query<any, any>({
      query: ({ id }: any) => ({
        url: `report/recent-updates/${id}`,
      }),
    }),
    uploadDocumentForChild: builder.mutation<
      any,
      { id: string; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `parent/child/${id}/documents`,
        method: "POST",
        body: formData,
        header: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    updateParentNotificationSettings: builder.mutation<any, any>({
      query: (data) => ({
        url: `parent/notification-settings`,
        method: "PUT",
        body: data,
      }),
    }),
    addInvoicePayment: builder.mutation<any, any>({
      query: (data) => ({
        url: `invoice/pay-invoice`,
        method: "POST",
        body: data,
      }),
    }),
    confirmInvoicePayment: builder.mutation<any, any>({
      query: (data) => ({
        url: `invoice/confirm-payment`,
        method: "POST",
        body: data,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetChildProgressQuery,
  useGetParentChildRecentUpdatesQuery,
  useConfirmInvoicePaymentMutation,
  useAddInvoicePaymentMutation,
  useGetParentDueInvoicesListQuery,
  useUpdateParentNotificationSettingsMutation,
  useGetParentNotificationSettingsQuery,
  useGetParentPayementHistoryQuery,
  useGetParentInvoicesListQuery,
  useGetParentBillingSummaryQuery,
  useGetGoalsByCategoryQuery,
  useGetParentDashboardStatsQuery,
  useGetCurrentGoalsandProgressQuery,
  useGetParentUpCommingSessionsQuery,
  useGetAllChildrenOfParentQuery,
  useGetParentChildDetailQuery,
  useGetParentChildDocumentsQuery,
  useUploadDocumentForChildMutation,
} = parentService;
