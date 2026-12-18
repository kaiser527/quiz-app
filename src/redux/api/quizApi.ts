import { IBackendRes, IModelPaginate, IQuiz } from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const quizApi = createApi({
  reducerPath: "quizApi",
  tagTypes: ["Quiz"],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    fetchQuizzes: builder.query<IBackendRes<IModelPaginate<IQuiz>>, string>({
      query: (qs) => ({
        url: `/api/quiz?${qs}`,
        method: "GET",
      }),
      providesTags: ["Quiz"],
    }),

    createQuiz: builder.mutation<
      IBackendRes<IQuiz>,
      {
        title: string;
        type: "Reading" | "Writing" | "Listening" | "Mixed";
        difficulty: "Easy" | "Medium" | "Hard";
        image: string;
        timeSeconds: number;
      }
    >({
      query: (body) => ({
        url: "/api/quiz",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["Quiz"],
    }),

    updateQuiz: builder.mutation<
      IBackendRes<IQuiz>,
      {
        id: string;
        body: {
          title: string;
          type: "Reading" | "Writing" | "Listening" | "Mixed";
          difficulty: "Easy" | "Medium" | "Hard";
          image: string;
          timeSeconds: number;
        };
      }
    >({
      query: ({ id, body }) => ({
        url: `/api/quiz/${id}`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["Quiz"],
    }),

    deleteQuiz: builder.mutation<IBackendRes<IQuiz>, string>({
      query: (id) => ({
        url: `/api/quiz/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Quiz"],
    }),
  }),
});

export const {
  useFetchQuizzesQuery,
  useUpdateQuizMutation,
  useCreateQuizMutation,
  useDeleteQuizMutation,
} = quizApi;
