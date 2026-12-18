import { IBackendRes, IModelPaginate, IUser } from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const userApi = createApi({
  reducerPath: "userApi",
  tagTypes: ["User"],
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    fetchUsers: builder.query<IBackendRes<IModelPaginate<IUser>>, string>({
      query: (qs) => ({
        url: `/api/user?${qs}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    updateUser: builder.mutation<
      IBackendRes<IUser>,
      {
        id: string;
        body: {
          firstName: string;
          lastName: string;
          image: string;
          role: string;
          gender: string;
        };
      }
    >({
      query: ({ id, body }) => ({
        url: `/api/user/${id}`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation<IBackendRes<IUser>, string>({
      query: (id: string) => ({
        url: `/api/user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useFetchUsersQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
