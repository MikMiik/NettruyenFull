import { baseApi } from "./baseApi";

export const comicApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHomeComics: builder.query({
      query: () => `comics`,
      transformResponse: (response) => response.data,
    }),
    getAllComics: builder.query({
      query: ({ limit, page, type = "all" }) =>
        `comics/all?limit=${limit}&page=${page}&type=${type}`,
      transformResponse: (response) => response.data,
    }),
    getComicDetail: builder.query({
      query: (slug) => `comics/${slug}`,
      transformResponse: (response) => response.data,
    }),
    getComicPages: builder.query({
      query: ({ slug, chapterId }) => `comics/${slug}/chapter/${chapterId}`,
      transformResponse: (response) => response.data,
    }),
  }),
});

export const {
  useGetHomeComicsQuery,
  useGetAllComicsQuery,
  useGetComicDetailQuery,
  useGetComicPagesQuery,
} = comicApi;
