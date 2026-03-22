import { api } from "../../services/api";

export const leaveApi = api.injectEndpoints({
  endpoints: (builder) => ({
    applyLeave: builder.mutation<
      any,
      { from: string; to: string; reason: string }
    >({
      query: (body) => ({
        url: "/leave/apply",
        method: "POST",
        body,
      }),
    }),

    getMyLeaves: builder.query<any[], void>({
      query: () => "/leave/my",
    }),

    getPendingLeaves: builder.query<any[], void>({
      query: () => "/leave/pending",
    }),

    updateLeaveStatus: builder.mutation<
      any,
      { id: string; status: "APPROVED" | "REJECTED" }
    >({
      query: ({ id, status }) => ({
        url: `/leave/${id}`,
        method: "PUT",
        body: { status },
      }),
    }),

    cancelLeave: builder.mutation({
        query: (id) => ({
          url: `/leaves/${id}`,
          method: "DELETE",
        }),
      }),

  }),
});

export const {
  useApplyLeaveMutation,
  useGetMyLeavesQuery,
  useGetPendingLeavesQuery,
  useUpdateLeaveStatusMutation,
  useCancelLeaveMutation
} = leaveApi;
