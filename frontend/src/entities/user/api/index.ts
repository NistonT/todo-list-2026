import { baseApi } from "@/shared/api/base";
import type { IUser } from "@/shared/model/types/user";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<IUser, void>({
      query: () => "/auth/me",
      providesTags: ["User"],
    }),
  }),
});

export const { useGetMeQuery } = userApi;
