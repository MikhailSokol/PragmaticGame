import { baseApi } from "@shared/api";
import { ApiGameResponse, Game } from "../model/types";

export const gameApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getGames: build.query<Game[], void>({
      query: () => "/game/list?partner_name=belparyaj",
      transformResponse: (response: ApiGameResponse): Game[] => {
        return response.result;
      },
    }),
  }),
});

export const { useGetGamesQuery } = gameApi;
