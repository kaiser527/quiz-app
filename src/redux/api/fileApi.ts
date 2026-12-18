import { IBackendRes, IRNFile } from "@/types/backend";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const fileApi = createApi({
  reducerPath: "fileApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    uploadSingleFile: builder.mutation<
      IBackendRes<{ fileName: string }>,
      { file: IRNFile; folder_type: string; fileType?: "Image" | "Audio" }
    >({
      query: ({ file, folder_type, fileType = "Image" }) => {
        const formData = new FormData();
        formData.append("fileUpload", file as any);
        return {
          url: "/api/file/upload",
          method: "POST",
          data: formData,
          params: { fileType },
          headers: {
            "Content-Type": "multipart/form-data",
            folder_type,
          },
        };
      },
    }),
  }),
});

export const { useUploadSingleFileMutation } = fileApi;
