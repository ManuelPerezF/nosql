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
import { formatDate } from "@/lib/format";
import type { InteractionDoc } from "@/services/interactions.service";
import type { MovieOption, User } from "@/lib/types";

type InteractionsTableProps = {
  interactions: InteractionDoc[];
  users: User[];
  movies: MovieOption[];
  onEdit: (item: InteractionDoc) => void;
  onDelete: (item: InteractionDoc) => void;
};

function userLabel(users: User[], userId: number) {
  const u = users.find((x) => x.user_id === userId);
  return u ? `${u.first_name} ${u.last_name}` : `#${userId}`;
}

function movieLabel(movies: MovieOption[], movieId: number) {
  const m = movies.find((x) => x.movie_id === movieId);
  return m ? m.title : `#${movieId}`;
}

export function InteractionsTable({
  interactions,
  users,
  movies,
  onEdit,
  onDelete,
}: InteractionsTableProps) {
  if (interactions.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No hay interacciones con estos filtros.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Usuario</TableHead>
          <TableHead>Película</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead className="w-20">Rating</TableHead>
          <TableHead className="w-24">Precio</TableHead>
          <TableHead className="w-28">Fecha</TableHead>
          <TableHead className="w-28 text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {interactions.map((item) => (
          <TableRow key={item._id}>
            <TableCell>{userLabel(users, item.user_id)}</TableCell>
            <TableCell>{movieLabel(movies, item.movie_id)}</TableCell>
            <TableCell>
              <Badge variant={item.type === "purchase" ? "default" : "secondary"}>
                {item.type}
              </Badge>
            </TableCell>
            <TableCell>{item.rating ?? "—"}</TableCell>
            <TableCell>${item.price_paid}</TableCell>
            <TableCell>{formatDate(item.viewed_at)}</TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon-sm" onClick={() => onEdit(item)}>
                  <PencilIcon />
                  <span className="sr-only">Editar</span>
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={() => onDelete(item)}>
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
