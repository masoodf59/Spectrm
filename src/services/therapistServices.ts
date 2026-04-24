import { splitApi } from "@/redux/api/splitApi";

export const therapistService = splitApi.injectEndpoints({
  endpoints: (builder) => ({
    getTherapistDashboardStats: builder.query<any, void>({
      query: () => ({
        url: "therapist/dashboard/stats",
      }),
    }),
    getTherapistScheduleStats: builder.query<any, void>({
      query: () => ({
        url: "therapist/schedule/stats",
      }),
    }),
    getTherapistLearnerStats: builder.query<any, void>({
      query: () => ({
        url: "therapist/learner/stats",
      }),
    }),
    getTherapistLearnersListData: builder.query<any, any>({
      query: ({ status, search }) => ({
        url: "therapist/learners",
        params: {
          status,
          search,
        },
      }),
    }),
    getTherapistLearnersOverview: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/overview`,
      }),
    }),
    getTherapistLearnersDocuments: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/documents`,
      }),
    }),
    getTherapistLearnersNotes: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/notes`,
      }),
    }),
    getSingleLearnerSessions: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/sessions`,
      }),
    }),
    getTherapistLearnersGoals: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/goals`,
      }),
    }),
    getTherapistTimeframeSession: builder.query<any, any>({
      query: ({ id }) => ({
        url: `therapist/learner/${id}/sessions/timeframe`,
      }),
    }),
    addTherapistLearnerNotes: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/learner/${id}/notes`,
        method: "POST",
        body: data,
      }),
    }),
    addTherapistLearnerGoal: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/learner/${id}/goal`,
        method: "POST",
        body: data,
      }),
    }),
    startTherapistSession: builder.mutation<any, any>({
      query: ({ id }) => ({
        url: `therapist/session/${id}/start`,
        method: "POST",
      }),
    }),
    endTherapistSession: builder.mutation<any, any>({
      query: ({ id }) => ({
        url: `therapist/session/${id}/end`,
        method: "POST",
      }),
    }),
    updateTherapistScheduleStatus: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/session/${id}/status`,
        method: "PUT",
        body: data,
      }),
    }),
    updateTherapistScheduleAttendance: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/session/${id}/attendance`,
        method: "PUT",
        body: data,
      }),
    }),
    addTherapistLearnerSessionData: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/session/${id}/details`,
        method: "POST",
        body: data,
      }),
    }),
    updateTherapistSessionData: builder.mutation<any, any>({
      query: ({ id, data }) => ({
        url: `therapist/session/${id}`,
        method: "PUT",
        body: data,
      }),
    }),
    getTherapistSessionList: builder.query<any, any>({
      query: ({ page, limit, search, status, date_filter, learner_id }) => ({
        url: "therapist/sessions",
        params: {
          page,
          limit,
          search,
          status,
          date_filter,
          learner_id,
        },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetTherapistDashboardStatsQuery,
  useEndTherapistSessionMutation,
  useGetTherapistTimeframeSessionQuery,
  useUpdateTherapistSessionDataMutation,
  useStartTherapistSessionMutation,
  useGetSingleLearnerSessionsQuery,
  useUpdateTherapistScheduleAttendanceMutation,
  useUpdateTherapistScheduleStatusMutation,
  useAddTherapistLearnerSessionDataMutation,
  useGetTherapistLearnersGoalsQuery,
  useAddTherapistLearnerGoalMutation,
  useAddTherapistLearnerNotesMutation,
  useGetTherapistLearnersOverviewQuery,
  useGetTherapistLearnersNotesQuery,
  useGetTherapistLearnersDocumentsQuery,
  useGetTherapistLearnerStatsQuery,
  useGetTherapistLearnersListDataQuery,
  useGetTherapistSessionListQuery,
  useGetTherapistScheduleStatsQuery,
} = therapistService;
