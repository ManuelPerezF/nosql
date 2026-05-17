"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useInteractions } from "@/hooks/use-interactions";
import { useLookup } from "@/hooks/use-lookup";
import type { InteractionDoc, InteractionPayload } from "@/services/interactions.service";
import { DeleteConfirmDialog } from "@/components/shared/delete-confirm-dialog";
import { TableSkeleton } from "@/components/shared/table-skeleton";
import { InteractionFormDialog } from "./interaction-form-dialog";
import { InteractionsFilters } from "./interactions-filters";
import { InteractionsTable } from "./interactions-table";

export function InteractionsSection() {
  const { users, movies, loading: lookupLoading } = useLookup();
  const {
    interactions,
    loading,
    filters,
    setFilters,
    create,
    update,
    remove,
  } = useInteractions();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<InteractionDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InteractionDoc | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleSubmit = async (payload: InteractionPayload, id?: string) => {
    if (id) {
      await update(id, payload);
    } else {
      await create(payload);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await remove(deleteTarget._id);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Interacciones</CardTitle>
        <CardDescription>
          Referencias a users (user_id) y movies (movie_id).
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <InteractionsFilters
          filters={filters}
          users={users}
          movies={movies}
          onFiltersChange={setFilters}
          onCreateClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        />

        <Separator />

        {loading || lookupLoading ? (
          <TableSkeleton />
        ) : (
          <InteractionsTable
            interactions={interactions}
            users={users}
            movies={movies}
            onEdit={(item) => {
              setEditing(item);
              setFormOpen(true);
            }}
            onDelete={setDeleteTarget}
          />
        )}
      </CardContent>

      <InteractionFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        interaction={editing}
        users={users}
        movies={movies}
        onSubmit={handleSubmit}
      />

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Eliminar interacción"
        description="¿Eliminar esta interacción? Esta acción no se puede deshacer."
        onConfirm={handleDelete}
        loading={deleting}
      />
    </Card>
  );
}
