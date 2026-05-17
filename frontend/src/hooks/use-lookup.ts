"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { lookupService } from "@/services/lookup.service";
import type { Actor, Genre, MovieOption, User } from "@/lib/types";

type LookupData = {
  genres: Genre[];
  actors: Actor[];
  users: User[];
  movies: MovieOption[];
};

const empty: LookupData = {
  genres: [],
  actors: [],
  users: [],
  movies: [],
};

export function useLookup() {
  const [data, setData] = useState<LookupData>(empty);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await lookupService.getAll());
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al cargar catálogos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { ...data, loading, refetch: load };
}
