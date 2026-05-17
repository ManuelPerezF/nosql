"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  moviesService,
  type MovieFilters,
  type MoviePayload,
} from "@/services/movies.service";
import type { Movie } from "@/lib/types";

const defaultFilters: MovieFilters = { q: "", genre_id: "", year: "" };

export function useMovies() {
  const [filters, setFilters] = useState<MovieFilters>(defaultFilters);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setMovies(await moviesService.list(filters));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al cargar películas");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    void load();
  }, [load]);

  const create = async (payload: MoviePayload) => {
    try {
      await moviesService.create(payload);
      toast.success("Película creada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al crear");
      throw e;
    }
  };

  const update = async (movieId: number, payload: Partial<MoviePayload>) => {
    try {
      await moviesService.update(movieId, payload);
      toast.success("Película actualizada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al actualizar");
      throw e;
    }
  };

  const remove = async (movieId: number) => {
    try {
      await moviesService.remove(movieId);
      toast.success("Película eliminada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al eliminar");
      throw e;
    }
  };

  return {
    movies,
    loading,
    filters,
    setFilters,
    create,
    update,
    remove,
    refetch: load,
  };
}
