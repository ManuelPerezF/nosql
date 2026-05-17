"use client";

import { PlusIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MovieFilters } from "@/services/movies.service";
import type { Genre } from "@/lib/types";

type MoviesFiltersProps = {
  filters: MovieFilters;
  genres: Genre[];
  onFiltersChange: (filters: MovieFilters) => void;
  onCreateClick: () => void;
};

export function MoviesFilters({
  filters,
  genres,
  onFiltersChange,
  onCreateClick,
}: MoviesFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="flex min-w-[200px] flex-1 flex-col gap-1.5">
        <label htmlFor="movie-search" className="text-sm font-medium">
          Buscar
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="movie-search"
            placeholder="Título o género..."
            className="pl-8"
            value={filters.q ?? ""}
            onChange={(e) => onFiltersChange({ ...filters, q: e.target.value })}
          />
        </div>
      </div>

      <div className="flex w-full flex-col gap-1.5 sm:w-44">
        <label className="text-sm font-medium">Género</label>
        <Select
          value={filters.genre_id || "all"}
          onValueChange={(v) =>
            onFiltersChange({ ...filters, genre_id: !v || v === "all" ? "" : v })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Todos</SelectItem>
              {genres.map((g) => (
                <SelectItem key={g.genre_id} value={String(g.genre_id)}>
                  {g.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex w-full flex-col gap-1.5 sm:w-28">
        <label htmlFor="movie-year" className="text-sm font-medium">
          Año
        </label>
        <Input
          id="movie-year"
          type="number"
          placeholder="Ej. 2022"
          value={filters.year ?? ""}
          onChange={(e) => onFiltersChange({ ...filters, year: e.target.value })}
        />
      </div>

      <Button onClick={onCreateClick} className="sm:ml-auto">
        <PlusIcon data-icon="inline-start" />
        Nueva película
      </Button>
    </div>
  );
}
