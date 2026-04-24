import { splitApi } from "@/redux/api/splitApi";

type Credentials = {
  name: string;
  email: string;
  number: string;
  // therapiest_role: string;
  message: string;
};
type TherpistInviteCredentials = {
  name: string;
  email: string;
  phone_number: string;

  message: string;
};
type TherapiestAssignCredentials = {
  child_id: any;
  therapist_ids: any;
};
type LearnersAssignCredentials = {
  child_ids: any;
  therapist_id: any;
};
type UpdateUserCredentials = {
  id: number;
  data: any;
};
type therapistCredentials = {
  role_id?: number;
  page?: number;
  limit?: number;
  status?: string;
  name?: string;
};
type activityCredentials = {
  limit?: number;
  page?: number;
};
type sessionCredentials = {
  limit?: number;
  page?: number;
  stats?: string;
  dateFilters?: string;
};
type therapistDetailCredentials = {
  id?: number | undefined;
};
export const adminService = splitApi.injectEndpoints({
  endpoints: (builder) => ({
    userRegister: builder.mutation<any, Credentials>({
      query: (credentials) => ({
        url: "auth/register",
        method: "POST",
        body: credentials,
      }),
    }),
    inviteTherapist: builder.mutation<any, TherpistInviteCredentials>({
      query: (credentials) => ({
        url: "user/invite-therapist",
        method: "POST",
        body: credentials,
      }),
    }),
    addLearner: builder.mutation<any, Credentials>({
      query: (credentials) => ({
        url: "user",
        method: "POST",
        body: credentials,
      }),
    }),
    createNewSession: builder.mutation<any, any>({
      query: (credentials) => ({
        url: "session",
        method: "POST",
        body: credentials,
      }),
    }),
    uploadNewDocument: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "document",
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    deleteUploadedDocument: builder.mutation<any, string>({
      query: (id) => ({
        url: `document/${id}`,
        method: "DELETE",
      }),
    }),
    updateSession: builder.mutation<any, any>({
      query: ({ id, credentials }) => ({
        url: `session/${id}`,
        method: "PUT",
        body: credentials,
      }),
    }),
    updateDocument: builder.mutation<any, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `document/${id}`,
        method: "PUT",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    removeChildTherapist: builder.mutation<any, any>({
      query: (credentials) => ({
        url: "user/remove-therapist",
        method: "POST",
        body: credentials,
      }),
    }),
    inviteNewTherapistDetail: builder.mutation<any, any>({
      query: (token) => ({
        url: `user/verify-invited-therapist?token=${token}`,
        method: "POST",
      }),
    }),
    registerInvitedTherapist: builder.mutation<any, any>({
      query: (credentials) => ({
        url: `user/register-invited-therapist`,
        method: "POST",
        body: credentials,
      }),
    }),
    assignTherapistsToLearner: builder.mutation<
      any,
      TherapiestAssignCredentials
    >({
      query: (payload) => ({
        url: "user/add-therapists-to-child",
        method: "POST",
        body: payload,
      }),
    }),
    assignLearnersToTherapist: builder.mutation<any, LearnersAssignCredentials>(
      {
        query: (payload) => ({
          url: "user/add-childs-to-therapist",
          method: "POST",
          body: payload,
        }),
      },
    ),
    updateUserData: builder.mutation<
      any,
      { id: string | number; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `user/${id}`,
        method: "PUT",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    updateTherapistData: builder.mutation<
      any,
      { id: string | number; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `user/therapist/${id}`,
        method: "PUT",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    updateClinicData: builder.mutation<
      any,
      { id: string | number; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `clinic/${id}`,
        method: "PUT",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    updateLearnerData: builder.mutation<any, UpdateUserCredentials>({
      query: ({ id, data }) => ({
        url: `user/learner/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    resendInvite: builder.mutation<any, any>({
      query: (data) => ({
        url: `user/resend-invite`,
        method: "POST",
        body: data,
      }),
    }),
    createInvoice: builder.mutation<any, any>({
      query: (data) => ({
        url: `invoice/create-invoice`,
        method: "POST",
        body: data,
      }),
    }),
    cancelledInvite: builder.mutation<any, any>({
      query: (data) => ({
        url: `user/cancelled-invite`,
        method: "POST",
        body: data,
      }),
    }),
    sendReminder: builder.mutation<any, any>({
      query: (data) => ({
        url: `invoice/send-reminder`,
        method: "POST",
        body: data,
      }),
    }),
    updateClinicHours: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `clinic/${id}/availability`,
        method: "PUT",
        body: data,
      }),
    }),
    updateNotificationSettings: builder.mutation<any, any>({
      query: ({ data }) => ({
        url: `notification/settings`,
        method: "PUT",
        body: data,
      }),
    }),
    updateSecuritySettings: builder.mutation<any, any>({
      query: ({ data }) => ({
        url: `user/change-password`,
        method: "POST",
        body: data,
      }),
    }),
    sendSessionReminder: builder.mutation<any, any>({
      query: ({ id }) => ({
        url: `session/remind/${id}`,
        method: "POST",
      }),
    }),
    updateRolePermissions: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `permissions/${id}`,
        method: "PUT",
        body: data,
      }),
    }),
    update2FASecuritySettings: builder.mutation<any, any>({
      query: ({ data }) => ({
        url: `user/update-security`,
        method: "PUT",
        body: data,
      }),
    }),
    updateModulePermissionsSettings: builder.mutation<any, any>({
      query: ({ data }) => ({
        url: `app-permissions`,
        method: "PUT",
        body: data,
      }),
    }),
    readAllNotifications: builder.mutation<any, any>({
      query: ({ data }) => ({
        url: `notification/read-all`,
        method: "POST",
        body: data,
      }),
    }),
    readSingleNotifications: builder.mutation<any, any>({
      query: ({ id }) => ({
        url: `notification/${id}/read`,
        method: "POST",
      }),
    }),

    getUserNotificationsSetting: builder.query<any, void>({
      query: () => ({ url: "notification/settings" }),
    }),
    getAllNotifications: builder.query<any, void>({
      query: () => ({ url: "notification" }),
    }),
    getInvoiceStatsData: builder.query<any, void>({
      query: () => ({ url: "invoice/stats" }),
    }),
    getDashboardStats: builder.query<any, void>({
      query: () => ({ url: "dashboard/admin/counts" }),
    }),
    getUploadedDocuments: builder.query<any, void>({
      query: () => ({ url: "document" }),
    }),
    exportCSVFile: builder.query<any, any>({
      query: ({ dateFilters }) => ({
        url: "session/export-csv",
        params: {
          dateFilters,
        },
      }),
    }),
    getTherapistStats: builder.query<any, void>({
      query: () => ({ url: "dashboard/therapist/stats" }),
    }),
    getClinicData: builder.query<any, void>({
      query: () => ({ url: "clinic" }),
    }),
    getDashboardBillingSummary: builder.query<any, void>({
      query: () => ({ url: "dashboard/admin/billed-summary" }),
    }),
    getTherapistLearners: builder.query<any, any>({
      query: ({ id }) => ({ url: `user/get-therapist-learner-session/${id}` }),
    }),
    getLearnerDetail: builder.query<any, any>({
      query: ({ id }) => ({ url: `learners/${id}` }),
    }),
    getDashboardTherapyTodaySessions: builder.query<any, any>({
      query: ({ limit, page }) => ({
        url: "dashboard/today-sessions",
        params: {
          limit,
          page,
        },
      }),
    }),
    getPendingInvitations: builder.query<any, any>({
      query: ({ limit, page, status }) => ({
        url: "user/all-pending-invitations",
        params: {
          limit,
          page,
          status,
        },
      }),
    }),

    getDashboardRecentActivities: builder.query<any, activityCredentials>({
      query: ({ limit, page }) => ({
        url: "activity",
        params: {
          limit,
          page,
        },
      }),
    }),
    getAllSessions: builder.query<any, sessionCredentials>({
      query: ({ limit, page, stats, dateFilters }) => ({
        url: "session",
        params: {
          limit,
          page,
          stats,
          dateFilters,
        },
      }),
    }),

    getAllUsers: builder.query<any, therapistCredentials>({
      query: ({ role_id, page = 1, limit = 10, status, name }) => ({
        url: "user",
        params: {
          role_id,
          page,
          limit,
          status,
          name,
        },
      }),
    }),

    getAllLearners: builder.query<any, any>({
      query: ({ limit, page, status, name }) => {
        const params: any = {
          limit,
          page,
        };

        if (name) params.search = name;
        if (status) params.status = status;

        return {
          url: "user/all-learner",
          params,
        };
      },
    }),

    getAllTherapists: builder.query<any, any>({
      query: ({ limit, page, status, name, therapiest_role }) => {
        const params: any = {
          limit,
          page,
          status,
        };

        if (name) params.name = name;
        if (therapiest_role) params.therapiest_role = therapiest_role;

        return {
          url: "user/all-therapists",
          params,
        };
      },
    }),
    getAllInvoices: builder.query<any, any>({
      query: ({ limit, page, status, kid_name }) => ({
        url: `invoice/get-all-invoices`,
        params: {
          limit,
          page,
          status,
          kid_name,
        },
      }),
    }),
    getAllDueInvoices: builder.query<any, void>({
      query: () => ({ url: "invoice/all-due-invoices" }),
    }),
    getBillingReportStats: builder.query<any, void>({
      query: () => ({ url: "report/stats" }),
    }),
    getSingleUserDetail: builder.query<any, therapistDetailCredentials>({
      query: ({ id }) => ({
        url: `user/${id}`,
      }),
    }),
    getRevenueTrendData: builder.query<any, any>({
      query: ({ interval }) => ({
        url: `report/revenue-trend`,
        params: {
          interval,
        },
      }),
    }),
    getGoalDistributionData: builder.query<any, any>({
      query: ({ child_id }) => ({
        url: `report/goal-distribution`,
        params: {
          child_id,
        },
      }),
    }),
    getTherapistSessionData: builder.query<any, void>({
      query: () => ({
        url: `report/therapist-sessions`,
      }),
    }),
    getBillingSummaryData: builder.query<any, void>({
      query: () => ({
        url: `report/billing-summary`,
      }),
    }),
    getBillingLearnerStatusData: builder.query<any, void>({
      query: () => ({
        url: `report/learner-status`,
      }),
    }),
    getTopPerformingLearnersData: builder.query<any, void>({
      query: () => ({
        url: `report/top-performing-learners`,
      }),
    }),
    getReportProgressBySkillAreaData: builder.query<any, any>({
      query: ({ id }: any) => ({
        url: `report/progress-by-skill-area/${id}`,
      }),
    }),
    getAppPermissionsData: builder.query<any, void>({
      query: () => ({
        url: `app-permissions`,
      }),
    }),
    exportAllInvoiceCsvData: builder.query<any, void>({
      query: () => ({
        url: `invoice/export-invoices`,
      }),
    }),
    getSingleSessionDetail: builder.query<any, therapistDetailCredentials>({
      query: ({ id }) => ({
        url: `session/${id}`,
      }),
    }),
    getRoleBasePermissions: builder.query<any, any>({
      query: ({ id }) => ({
        url: `permissions/${id}`,
      }),
    }),
    getSingleInvoiceDetail: builder.query<any, any>({
      query: ({ id }) => ({
        url: `invoice/get-one-invoice/${id}`,
      }),
    }),

    SingleLearnerTherapists: builder.mutation<any, any>({
      query: (data) => ({
        url: `user/learner-therapists`,
        method: "POST",
        body: data,
      }),
    }),
    getChatMembersList: builder.query<any, void>({
      query: () => ({
        url: `chats`,
      }),
    }),
    getRecentAcheivements: builder.query<any, any>({
      query: ({ id }: any) => ({
        url: `report/recent-achievements/${id}`,
      }),
    }),
    getChatConversationUser: builder.query<any, any>({
      query: ({ id }: any) => ({
        url: `chats/conversation-with/${id}`,
      }),
    }),

    CreateConversation: builder.mutation<any, any>({
      query: ({ data }: any) => ({
        url: `chats`,
        method: "POST",
        body: data,
      }),
    }),
    SendMessage: builder.mutation<any, FormData>({
      query: (formData: any) => ({
        url: `chats/message`,
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    UpdateSettingData: builder.mutation<any, FormData>({
      query: (formData: any) => ({
        url: `landing-page`,
        method: "PATCH",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
    }),
    getSettingsData: builder.query<any, void>({
      query: () => ({
        url: `landing-page`,
      }),
    }),
    getAllParentsList: builder.query<any, void>({
      query: () => ({
        url: `user/all-parents`,
      }),
    }),
    getChatMessages: builder.query<any, any>({
      query: ({ id }: any) => ({
        url: `chats/${id}/messages`,
      }),
    }),
    getClinicAvailability: builder.query<any, any>({
      query: ({ date, duration, clinic_id, therapist_id, child_id }: any) => ({
        url: `session/availability`,
        params: {
          date,
          duration,
          clinic_id,
          therapist_id,
          child_id,
        },
      }),
    }),
    getUnitInvoicesList: builder.query<any, any>({
      query: ({ from, to, page, limit }: any) => ({
        url: `unit-invoice/all`,
        params: {
          from,
          to,
          page,
          limit,
        },
      }),
    }),
    getDownloadInvoiceList: builder.query<any, any>({
      query: ({ from, to }: any) => ({
        url: `unit-invoice/download-pdf`,
        params: {
          from,
          to,
        },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetDashboardStatsQuery,
  useGetDownloadInvoiceListQuery,
  useGetUnitInvoicesListQuery,
  useGetSettingsDataQuery,
  useGetChatMessagesQuery,
  useUpdateSettingDataMutation,
  useGetClinicAvailabilityQuery,
  useSendMessageMutation,
  useGetChatConversationUserQuery,
  useCreateConversationMutation,
  useGetAllParentsListQuery,
  useGetRecentAcheivementsQuery,
  useGetChatMembersListQuery,
  useSingleLearnerTherapistsMutation,
  useReadSingleNotificationsMutation,
  useSendSessionReminderMutation,
  useUpdateTherapistDataMutation,
  useReadAllNotificationsMutation,
  useGetAllNotificationsQuery,
  useGetRoleBasePermissionsQuery,
  useUpdateRolePermissionsMutation,
  useLazyExportAllInvoiceCsvDataQuery,
  useGetInvoiceStatsDataQuery,
  useGetAppPermissionsDataQuery,
  useUpdateModulePermissionsSettingsMutation,
  useUpdate2FASecuritySettingsMutation,
  useGetClinicDataQuery,
  useUpdateSecuritySettingsMutation,
  useUpdateNotificationSettingsMutation,
  useGetUserNotificationsSettingQuery,
  useUpdateClinicHoursMutation,
  useUpdateClinicDataMutation,
  useGetReportProgressBySkillAreaDataQuery,
  useGetTopPerformingLearnersDataQuery,
  useGetBillingLearnerStatusDataQuery,
  useGetBillingSummaryDataQuery,
  useGetGoalDistributionDataQuery,
  useGetTherapistSessionDataQuery,
  useSendReminderMutation,
  useGetRevenueTrendDataQuery,
  useGetBillingReportStatsQuery,
  useGetSingleInvoiceDetailQuery,
  useGetAllDueInvoicesQuery,
  useGetAllInvoicesQuery,
  useCreateInvoiceMutation,
  useGetUploadedDocumentsQuery,
  useDeleteUploadedDocumentMutation,
  useUploadNewDocumentMutation,
  useUpdateDocumentMutation,
  useUpdateSessionMutation,
  useLazyExportCSVFileQuery,
  useGetSingleSessionDetailQuery,
  useResendInviteMutation,
  useCancelledInviteMutation,
  useGetPendingInvitationsQuery,
  useGetTherapistStatsQuery,
  useRemoveChildTherapistMutation,
  useGetLearnerDetailQuery,
  useUserRegisterMutation,
  useGetAllTherapistsQuery,
  useGetDashboardBillingSummaryQuery,
  useGetAllLearnersQuery,
  useGetDashboardTherapyTodaySessionsQuery,
  useInviteTherapistMutation,
  useRegisterInvitedTherapistMutation,
  useInviteNewTherapistDetailMutation,
  useAddLearnerMutation,
  useGetAllSessionsQuery,
  useGetAllUsersQuery,
  useGetTherapistLearnersQuery,
  useUpdateLearnerDataMutation,
  useCreateNewSessionMutation,
  useGetDashboardRecentActivitiesQuery,
  useUpdateUserDataMutation,
  useGetSingleUserDetailQuery,
  useAssignTherapistsToLearnerMutation,
  useAssignLearnersToTherapistMutation,
  useLazyGetDashboardStatsQuery,
} = adminService;
