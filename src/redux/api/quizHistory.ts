import {
  IBackendRes,
  IHistory,
  IModelPaginate,
  IProgress,
  IUserAnswer,
} from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const quizHistoryApi = createApi({
  reducerPath: "quizHistoryApi",
  tagTypes: [
    "QuizHistory",
    "UserAnswers",
    "AvgScore",
    "WaitingHistories",
    "Progress",
  ],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    createQuizHistory: builder.mutation<IBackendRes<IHistory>, string>({
      query: (quizId) => ({
        url: `/api/history/${quizId}`,
        method: "POST",
      }),
      invalidatesTags: ["QuizHistory"],
    }),

    fetchHistoryAvgScore: builder.query<
      IBackendRes<{ avgScore: number }>,
      void
    >({
      query: () => ({
        url: "/api/history/avg-score",
        method: "GET",
      }),
      providesTags: ["AvgScore"],
    }),

    fetchQuizHistories: builder.query<
      IBackendRes<IModelPaginate<IHistory>>,
      string
    >({
      query: (qs) => ({
        url: `/api/history?${qs}`,
        method: "GET",
      }),
      providesTags: ["QuizHistory"],
    }),

    fetchUserAnswers: builder.query<IBackendRes<IUserAnswer[]>, string>({
      query: (historyId) => ({
        url: `/api/history/user-answer/${historyId}`,
        method: "GET",
      }),
      providesTags: ["UserAnswers"],
    }),

    upsertUserAnswers: builder.mutation<
      IBackendRes<void>,
      {
        quizHistoryId: string;
        questionId: string;
        selectedAnswerId?: string | null;
        essayAnswer?: string | null;
      }
    >({
      query: (body) => ({
        url: `/api/history/user-answer`,
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["UserAnswers"],
    }),

    submitQuizHistory: builder.mutation<IBackendRes<IHistory>, string>({
      query: (historyId) => ({
        url: `/api/history/submit/${historyId}`,
        method: "POST",
      }),
      invalidatesTags: [
        "UserAnswers",
        "QuizHistory",
        "AvgScore",
        "WaitingHistories",
        "Progress",
      ],
    }),

    gradeEssayAnswers: builder.mutation<
      IBackendRes<void>,
      {
        answers: { userAnswerId: string; isCorrect: boolean }[];
      }
    >({
      query: (body) => ({
        url: `/api/history/grade-essays`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: [
        "UserAnswers",
        "QuizHistory",
        "AvgScore",
        "WaitingHistories",
        "Progress",
      ],
    }),

    fetchWaitingHistories: builder.query<IBackendRes<IHistory[]>, void>({
      query: () => ({
        url: `/api/history/waiting`,
        method: "GET",
      }),
      providesTags: ["WaitingHistories"],
    }),

    fetchWaitingUserAnswers: builder.query<IBackendRes<IUserAnswer[]>, string>({
      query: (historyId) => ({
        url: `/api/history/waiting/${historyId}`,
        method: "GET",
      }),
    }),

    fetchProgress: builder.query<IBackendRes<IProgress>, number>({
      query: (limit) => ({
        url: `/api/history/progress?limit=${limit}`,
        method: "GET",
      }),
      providesTags: ["Progress"],
    }),
  }),
});

export const {
  useFetchHistoryAvgScoreQuery,
  useCreateQuizHistoryMutation,
  useFetchQuizHistoriesQuery,
  useFetchUserAnswersQuery,
  useUpsertUserAnswersMutation,
  useSubmitQuizHistoryMutation,
  useGradeEssayAnswersMutation,
  useFetchWaitingHistoriesQuery,
  useFetchWaitingUserAnswersQuery,
  useFetchProgressQuery,
} = quizHistoryApi;
