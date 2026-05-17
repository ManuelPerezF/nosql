import { apiClient, buildQuery } from "@/lib/api-client";
import type { Movie } from "@/lib/types";

export type MovieFilters = {
  q?: string;
  genre_id?: string;
  year?: string;
};

export type MoviePayload = {
  title: string;
  year: number;
  genre_id: number;
  actor_ids: number[];
  list_price: number;
  movie_id?: number;
};

export const moviesService = {
  list(filters: MovieFilters = {}) {
    return apiClient.get<Movie[]>(`/api/movies${buildQuery(filters)}`);
  },

  getById(movieId: number) {
    return apiClient.get<Movie>(`/api/movies/${movieId}`);
  },

  create(payload: MoviePayload) {
    return apiClient.post<Movie>("/api/movies", payload);
  },

  update(movieId: number, payload: Partial<MoviePayload>) {
    return apiClient.put<Movie>(`/api/movies/${movieId}`, payload);
  },

  remove(movieId: number) {
    return apiClient.delete<{ ok: boolean }>(`/api/movies/${movieId}`);
  },
};
