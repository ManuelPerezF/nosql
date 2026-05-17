"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MoviePayload } from "@/services/movies.service";
import type { Actor, Genre, Movie } from "@/lib/types";

type FormState = {
  movie_id: string;
  title: string;
  year: string;
  genre_id: string;
  actor_ids: number[];
  list_price: string;
};

const emptyForm: FormState = {
  movie_id: "",
  title: "",
  year: new Date().getFullYear().toString(),
  genre_id: "",
  actor_ids: [],
  list_price: "",
};

type MovieFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie?: Movie | null;
  genres: Genre[];
  actors: Actor[];
  onSubmit: (payload: MoviePayload, movieId?: number) => Promise<void>;
};

export function MovieFormDialog({
  open,
  onOpenChange,
  movie,
  genres,
  actors,
  onSubmit,
}: MovieFormDialogProps) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);

  const isEdit = Boolean(movie);

  useEffect(() => {
    if (!open) return;
    if (movie) {
      setForm({
        movie_id: String(movie.movie_id),
        title: movie.title,
        year: String(movie.year),
        genre_id: String(movie.genre_id),
        actor_ids: [...movie.actor_ids],
        list_price: String(movie.list_price),
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, movie]);

  const toggleActor = (actorId: number, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      actor_ids: checked
        ? [...prev.actor_ids, actorId]
        : prev.actor_ids.filter((id) => id !== actorId),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: MoviePayload = {
        title: form.title,
        year: Number(form.year),
        genre_id: Number(form.genre_id),
        actor_ids: form.actor_ids,
        list_price: Number(form.list_price) || 0,
        ...(isEdit || !form.movie_id ? {} : { movie_id: Number(form.movie_id) }),
      };
      await onSubmit(payload, movie?.movie_id);
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar película" : "Nueva película"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {!isEdit && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="movie-id">ID (opcional)</Label>
                <Input
                  id="movie-id"
                  placeholder="Auto"
                  value={form.movie_id}
                  onChange={(e) => setForm({ ...form, movie_id: e.target.value })}
                />
              </div>
            )}
            <div className={`flex flex-col gap-1.5 ${isEdit ? "sm:col-span-2" : ""}`}>
              <Label htmlFor="movie-title">Título</Label>
              <Input
                id="movie-title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="movie-year">Año</Label>
              <Input
                id="movie-year"
                type="number"
                required
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Género</Label>
              <Select
                value={form.genre_id}
                onValueChange={(v) => setForm({ ...form, genre_id: v ?? "" })}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {genres.map((g) => (
                      <SelectItem key={g.genre_id} value={String(g.genre_id)}>
                        {g.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="movie-price">Precio</Label>
              <Input
                id="movie-price"
                type="number"
                value={form.list_price}
                onChange={(e) => setForm({ ...form, list_price: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Actores</Label>
            <ScrollArea className="h-36 rounded-md border p-3">
              <div className="flex flex-col gap-2">
                {actors.map((actor) => (
                  <label
                    key={actor.actor_id}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={form.actor_ids.includes(actor.actor_id)}
                      onCheckedChange={(checked) =>
                        toggleActor(actor.actor_id, checked === true)
                      }
                    />
                    {actor.name}
                  </label>
                ))}
              </div>
            </ScrollArea>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Guardando..." : isEdit ? "Guardar" : "Crear"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
