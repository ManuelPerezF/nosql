import { apiClient, buildQuery } from "@/lib/api-client";
import { formatId } from "@/lib/format";
import type { Interaction } from "@/lib/types";

export type InteractionFilters = {
  user_id?: string;
  movie_id?: string;
  type?: string;
};

export type InteractionPayload = {
  user_id: number;
  movie_id: number;
  type: string;
  rating: number | null;
  price_paid: number;
  viewed_at: string;
};

export type InteractionDoc = Interaction;

function normalize(doc: Interaction & { _id: unknown }): InteractionDoc {
  return {
    ...doc,
    _id: formatId(doc._id),
    viewed_at:
      typeof doc.viewed_at === "string"
        ? doc.viewed_at
        : new Date(doc.viewed_at).toISOString(),
  };
}

export const interactionsService = {
  async list(filters: InteractionFilters = {}) {
    const rows = await apiClient.get<(Interaction & { _id: unknown })[]>(
      `/api/interactions${buildQuery(filters)}`
    );
    return rows.map(normalize);
  },

  create(payload: InteractionPayload) {
    return apiClient.post<InteractionDoc>("/api/interactions", payload);
  },

  update(id: string, payload: Partial<InteractionPayload>) {
    return apiClient.put<InteractionDoc>(`/api/interactions/${id}`, payload);
  },

  remove(id: string) {
    return apiClient.delete<{ ok: boolean }>(`/api/interactions/${id}`);
  },
};
