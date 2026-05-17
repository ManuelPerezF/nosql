"use client";

import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InteractionFilters } from "@/services/interactions.service";
import type { MovieOption, User } from "@/lib/types";

type InteractionsFiltersProps = {
  filters: InteractionFilters;
  users: User[];
  movies: MovieOption[];
  onFiltersChange: (filters: InteractionFilters) => void;
  onCreateClick: () => void;
};

export function InteractionsFilters({
  filters,
  users,
  movies,
  onFiltersChange,
  onCreateClick,
}: InteractionsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="flex w-full flex-col gap-1.5 sm:w-52">
        <label className="text-sm font-medium">Usuario</label>
        <Select
          value={filters.user_id || "all"}
          onValueChange={(v) =>
            onFiltersChange({ ...filters, user_id: !v || v === "all" ? "" : v })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Todos</SelectItem>
              {users.map((u) => (
                <SelectItem key={u.user_id} value={String(u.user_id)}>
                  {u.first_name} {u.last_name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex w-full flex-col gap-1.5 sm:w-52">
        <label className="text-sm font-medium">Película</label>
        <Select
          value={filters.movie_id || "all"}
          onValueChange={(v) =>
            onFiltersChange({ ...filters, movie_id: !v || v === "all" ? "" : v })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Todas" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Todas</SelectItem>
              {movies.map((m) => (
                <SelectItem key={m.movie_id} value={String(m.movie_id)}>
                  {m.title}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex w-full flex-col gap-1.5 sm:w-36">
        <label className="text-sm font-medium">Tipo</label>
        <Select
          value={filters.type || "all"}
          onValueChange={(v) =>
            onFiltersChange({ ...filters, type: !v || v === "all" ? "" : v })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="view">view</SelectItem>
              <SelectItem value="purchase">purchase</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={onCreateClick} className="sm:ml-auto">
        <PlusIcon data-icon="inline-start" />
        Nueva interacción
      </Button>
    </div>
  );
}
