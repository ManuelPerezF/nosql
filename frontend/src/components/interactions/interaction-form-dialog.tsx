"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InteractionDoc, InteractionPayload } from "@/services/interactions.service";
import type { MovieOption, User } from "@/lib/types";

type FormState = {
  user_id: string;
  movie_id: string;
  type: string;
  rating: string;
  price_paid: string;
  viewed_at: string;
};

const emptyForm = (): FormState => ({
  user_id: "",
  movie_id: "",
  type: "view",
  rating: "",
  price_paid: "",
  viewed_at: new Date().toISOString().slice(0, 10),
});

type InteractionFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  interaction?: InteractionDoc | null;
  users: User[];
  movies: MovieOption[];
  onSubmit: (payload: InteractionPayload, id?: string) => Promise<void>;
};

export function InteractionFormDialog({
  open,
  onOpenChange,
  interaction,
  users,
  movies,
  onSubmit,
}: InteractionFormDialogProps) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(interaction);

  useEffect(() => {
    if (!open) return;
    if (interaction) {
      setForm({
        user_id: String(interaction.user_id),
        movie_id: String(interaction.movie_id),
        type: interaction.type,
        rating: interaction.rating != null ? String(interaction.rating) : "",
        price_paid: String(interaction.price_paid),
        viewed_at: interaction.viewed_at.slice(0, 10),
      });
    } else {
      setForm(emptyForm());
    }
  }, [open, interaction]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: InteractionPayload = {
        user_id: Number(form.user_id),
        movie_id: Number(form.movie_id),
        type: form.type,
        rating: form.rating ? Number(form.rating) : null,
        price_paid: Number(form.price_paid) || 0,
        viewed_at: form.viewed_at,
      };
      await onSubmit(payload, interaction?._id);
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Editar interacción" : "Nueva interacción"}
          </DialogTitle>
          <DialogDescription>
            Referencias a user_id y movie_id (sin embeber documentos completos).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>Usuario</Label>
            <Select
              value={form.user_id}
              onValueChange={(v) => setForm({ ...form, user_id: v ?? "" })}
              required
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccionar..." />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {users.map((u) => (
                    <SelectItem key={u.user_id} value={String(u.user_id)}>
                      {u.first_name} {u.last_name} — {u.country}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Película</Label>
            <Select
              value={form.movie_id}
              onValueChange={(v) => setForm({ ...form, movie_id: v ?? "" })}
              required
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccionar..." />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {movies.map((m) => (
                    <SelectItem key={m.movie_id} value={String(m.movie_id)}>
                      {m.title} ({m.year})
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label>Tipo</Label>
              <Select
                value={form.type}
                onValueChange={(v) => setForm({ ...form, type: v ?? "view" })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="view">view</SelectItem>
                    <SelectItem value="purchase">purchase</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="rating">Rating (1-5)</Label>
              <Input
                id="rating"
                type="number"
                min={1}
                max={5}
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="price">Precio pagado</Label>
              <Input
                id="price"
                type="number"
                value={form.price_paid}
                onChange={(e) => setForm({ ...form, price_paid: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="date">Fecha</Label>
              <Input
                id="date"
                type="date"
                value={form.viewed_at}
                onChange={(e) => setForm({ ...form, viewed_at: e.target.value })}
              />
            </div>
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
