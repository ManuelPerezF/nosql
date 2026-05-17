"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  interactionsService,
  type InteractionDoc,
  type InteractionFilters,
  type InteractionPayload,
} from "@/services/interactions.service";

const defaultFilters: InteractionFilters = {
  user_id: "",
  movie_id: "",
  type: "",
};

export function useInteractions() {
  const [filters, setFilters] = useState<InteractionFilters>(defaultFilters);
  const [interactions, setInteractions] = useState<InteractionDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setInteractions(await interactionsService.list(filters));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al cargar interacciones");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    void load();
  }, [load]);

  const create = async (payload: InteractionPayload) => {
    try {
      await interactionsService.create(payload);
      toast.success("Interacción creada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al crear");
      throw e;
    }
  };

  const update = async (id: string, payload: Partial<InteractionPayload>) => {
    try {
      await interactionsService.update(id, payload);
      toast.success("Interacción actualizada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al actualizar");
      throw e;
    }
  };

  const remove = async (id: string) => {
    try {
      await interactionsService.remove(id);
      toast.success("Interacción eliminada");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error al eliminar");
      throw e;
    }
  };

  return {
    interactions,
    loading,
    filters,
    setFilters,
    create,
    update,
    remove,
    refetch: load,
  };
}
