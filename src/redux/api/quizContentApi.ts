import { IBackendRes, IContent } from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const quizContentApi = createApi({
  reducerPath: "quizContentApi",
  tagTypes: ["QuizContent"],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    fetchQuizContents: builder.query<IBackendRes<IContent[]>, string>({
      query: (quizId) => ({
        url: `/api/quiz-content/${quizId}`,
        method: "GET",
      }),
      providesTags: ["QuizContent"],
    }),

    upsertQuizContent: builder.mutation<
      IBackendRes<IContent[]>,
      {
        quizId: string;
        contents: IContent[];
      }
    >({
      query: (body) => ({
        url: `/api/quiz-content`,
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["QuizContent"],
    }),
  }),
});

export const { useFetchQuizContentsQuery, useUpsertQuizContentMutation } =
  quizContentApi;
