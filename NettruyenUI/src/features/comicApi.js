import { baseApi } from "./baseApi";

export const comicApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHomeComics: builder.query({
      query: () => `comics`,
      transformResponse: (response) => response.data,
    }),
    getAllComics: builder.query({
      query: ({ limit, page }) => `comics/all?limit=${limit}&page=${page}`,
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetHomeComicsQuery, useGetAllComicsQuery } = comicApi;
