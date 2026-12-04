import type { PublicUser } from "../../../entities/user/model/types";
import { baseApi } from "../../../shared/api/baseApi";
import type { AuthRequest } from "../model/types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<PublicUser, void>({
      query: () => "/auth/me",
      providesTags: ["Me"],
    }),
    register: builder.mutation<PublicUser, AuthRequest>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    login: builder.mutation<PublicUser, AuthRequest>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      invalidatesTags: ["Me"],
    }),
  }),
});

export const { useGetMeQuery, useRegisterMutation, useLoginMutation } = authApi;