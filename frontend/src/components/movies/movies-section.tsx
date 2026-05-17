"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useLookup } from "@/hooks/use-lookup";
import { useMovies } from "@/hooks/use-movies";
import type { MoviePayload } from "@/services/movies.service";
import type { Movie } from "@/lib/types";
import { DeleteConfirmDialog } from "@/components/shared/delete-confirm-dialog";
import { TableSkeleton } from "@/components/shared/table-skeleton";
import { MovieFormDialog } from "./movie-form-dialog";
import { MoviesFilters } from "./movies-filters";
import { MoviesTable } from "./movies-table";

export function MoviesSection() {
  const { genres, actors, loading: lookupLoading } = useLookup();
  const {
    movies,
    loading,
    filters,
    setFilters,
    create,
    update,
    remove,
  } = useMovies();

  const [formOpen, setFormOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Movie | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleSubmit = async (payload: MoviePayload, movieId?: number) => {
    if (movieId) {
      await update(movieId, payload);
    } else {
      await create(payload);
    }
  };

  const hasActiveFilters = Boolean(
    filters.q?.trim() || filters.genre_id || filters.year
  );
  const isDatabaseEmpty =
    !lookupLoading && genres.length === 0 && actors.length === 0;

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await remove(deleteTarget.movie_id);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Películas</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <MoviesFilters
          filters={filters}
          genres={genres}
          onFiltersChange={setFilters}
          onCreateClick={() => {
            setEditingMovie(null);
            setFormOpen(true);
          }}
        />

        <Separator />

        {loading || lookupLoading ? (
          <TableSkeleton />
        ) : (
          <MoviesTable
            movies={movies}
            hasActiveFilters={hasActiveFilters}
            isDatabaseEmpty={isDatabaseEmpty}
            onEdit={(movie) => {
              setEditingMovie(movie);
              setFormOpen(true);
            }}
            onDelete={setDeleteTarget}
          />
        )}
      </CardContent>

      <MovieFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        movie={editingMovie}
        genres={genres}
        actors={actors}
        onSubmit={handleSubmit}
      />

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Eliminar película"
        description={`¿Eliminar "${deleteTarget?.title}"? Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </Card>
  );
}
