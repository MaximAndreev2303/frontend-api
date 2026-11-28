import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Post } from "../types/Post";

export interface AuthRequest {
  email: string;
  password: string;
}

export interface PublicUser {
  id: number;
  email: string;
}

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include",
  }),
  tagTypes: ["Me"],
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => "/posts",
    }),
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

export const {
  useGetPostsQuery,
  useGetMeQuery,
  useRegisterMutation,
  useLoginMutation,
} = baseApi;