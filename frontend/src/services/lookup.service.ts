import { apiClient } from "@/lib/api-client";
import type { Actor, Genre, MovieOption, User } from "@/lib/types";

export const lookupService = {
  getGenres: () => apiClient.get<Genre[]>("/api/lookup/genres"),
  getActors: () => apiClient.get<Actor[]>("/api/lookup/actors"),
  getUsers: () => apiClient.get<User[]>("/api/lookup/users"),
  getMovies: () => apiClient.get<MovieOption[]>("/api/lookup/movies"),

  async getAll() {
    const [genres, actors, users, movies] = await Promise.all([
      lookupService.getGenres(),
      lookupService.getActors(),
      lookupService.getUsers(),
      lookupService.getMovies(),
    ]);
    return { genres, actors, users, movies };
  },
};
