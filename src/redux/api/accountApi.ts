import { IAccount, IBackendRes, IUser } from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const accountApi = createApi({
  reducerPath: "accountApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Account"],
  endpoints: (builder) => ({
    login: builder.mutation<
      IBackendRes<IAccount>,
      { email: string; password: string }
    >({
      query: (body) => ({
        url: "/api/auth/login",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["Account"],
    }),

    logout: builder.mutation<
      IBackendRes<{ message: string }>,
      { refreshToken: string }
    >({
      query: (body) => ({
        url: "/api/auth/revoke-refresh-token",
        method: "POST",
        data: body,
      }),
    }),

    fetchAccount: builder.query<IBackendRes<IUser>, void>({
      query: () => ({
        url: "/api/auth/current-user",
        method: "GET",
      }),
      providesTags: ["Account"],
    }),

    register: builder.mutation<
      IBackendRes<IUser>,
      {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
        gender: string;
      }
    >({
      query: (body) => ({
        url: "/api/auth/register",
        method: "POST",
        data: body,
      }),
    }),

    updateProfile: builder.mutation<
      IBackendRes<IAccount>,
      {
        firstName: string;
        lastName: string;
        email: string;
        password?: string;
        gender: string;
        image: string;
      }
    >({
      query: (body) => ({
        url: "/api/auth/update-profile",
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["Account"],
    }),
  }),
});

export const {
  useLoginMutation,
  useFetchAccountQuery,
  useRegisterMutation,
  useLogoutMutation,
  useUpdateProfileMutation,
} = accountApi;
