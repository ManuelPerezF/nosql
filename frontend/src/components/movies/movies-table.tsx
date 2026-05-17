"use client";

import { PencilIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import type { Movie } from "@/lib/types";

type MoviesTableProps = {
  movies: Movie[];
  hasActiveFilters: boolean;
  isDatabaseEmpty: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
};

export function MoviesTable({
  movies,
  hasActiveFilters,
  isDatabaseEmpty,
  onEdit,
  onDelete,
}: MoviesTableProps) {
  if (movies.length === 0) {
    if (isDatabaseEmpty) {
      return (
        <EmptyState
          title="Base de datos vacía"
          description='En la carpeta backend ejecuta: npm run seed — eso carga géneros, actores, películas e interacciones de ejemplo.'
        />
      );
    }
    return (
      <EmptyState
        title="Sin resultados"
        description={
          hasActiveFilters
            ? "No hay películas que coincidan con los filtros. Prueba limpiar búsqueda, género o año."
            : "No hay películas registradas."
        }
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-16">ID</TableHead>
          <TableHead>Título</TableHead>
          <TableHead className="w-20">Año</TableHead>
          <TableHead>Género</TableHead>
          <TableHead>Actores</TableHead>
          <TableHead className="w-24">Precio</TableHead>
          <TableHead className="w-28 text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {movies.map((movie) => (
          <TableRow key={movie.movie_id}>
            <TableCell className="font-mono text-xs">{movie.movie_id}</TableCell>
            <TableCell className="font-medium">{movie.title}</TableCell>
            <TableCell>{movie.year}</TableCell>
            <TableCell>
              <Badge variant="secondary" title={`genre_id: ${movie.genre_id}`}>
                {movie.genre_name}
              </Badge>
            </TableCell>
            <TableCell className="font-mono text-xs">
              [{movie.actor_ids.join(", ")}]
            </TableCell>
            <TableCell>${movie.list_price}</TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon-sm" onClick={() => onEdit(movie)}>
                  <PencilIcon />
                  <span className="sr-only">Editar</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onDelete(movie)}
                >
                  <Trash2Icon />
                  <span className="sr-only">Eliminar</span>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
