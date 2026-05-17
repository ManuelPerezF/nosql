import { Router } from "express";
import { ObjectId } from "mongodb";
import { getDb } from "../db/connection";

const router = Router();

function buildFilter(query: Record<string, unknown>) {
  const filter: Record<string, unknown> = {};

  if (query.user_id !== undefined && query.user_id !== "") {
    filter.user_id = Number(query.user_id);
  }
  if (query.movie_id !== undefined && query.movie_id !== "") {
    filter.movie_id = Number(query.movie_id);
  }
  if (query.type !== undefined && query.type !== "") {
    filter.type = String(query.type);
  }

  return filter;
}

function serialize(doc: Record<string, unknown> | null) {
  if (!doc) return null;
  return {
    ...doc,
    _id: doc._id ? String(doc._id) : undefined,
  };
}

router.get("/", async (req, res) => {
  const filter = buildFilter(req.query as Record<string, unknown>);
  const interactions = await getDb()
    .collection("interactions")
    .find(filter)
    .sort({ viewed_at: -1 })
    .toArray();
  res.json(interactions.map((doc) => serialize(doc as Record<string, unknown>)));
});

router.get("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }
  const interaction = await getDb()
    .collection("interactions")
    .findOne({ _id: new ObjectId(req.params.id) });
  if (!interaction) {
    res.status(404).json({ error: "Interacción no encontrada" });
    return;
  }
  res.json(serialize(interaction as Record<string, unknown>));
});

router.post("/", async (req, res) => {
  const { user_id, movie_id, type, rating, price_paid, viewed_at } = req.body;

  if (user_id === undefined || movie_id === undefined || !type) {
    res.status(400).json({ error: "user_id, movie_id y type son obligatorios" });
    return;
  }

  const db = getDb();
  const user = await db.collection("users").findOne({ user_id: Number(user_id) });
  if (!user) {
    res.status(400).json({ error: "Usuario no encontrado" });
    return;
  }

  const movie = await db.collection("movies").findOne({ movie_id: Number(movie_id) });
  if (!movie) {
    res.status(400).json({ error: "Película no encontrada" });
    return;
  }

  const doc = {
    user_id: Number(user_id),
    movie_id: Number(movie_id),
    type: String(type),
    rating: rating !== undefined ? Number(rating) : null,
    price_paid: price_paid !== undefined ? Number(price_paid) : (movie.list_price as number),
    viewed_at: viewed_at ? new Date(viewed_at) : new Date(),
  };

  const result = await db.collection("interactions").insertOne(doc);
  res.status(201).json({ _id: result.insertedId.toString(), ...doc });
});

router.put("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  const { user_id, movie_id, type, rating, price_paid, viewed_at } = req.body;
  const update: Record<string, unknown> = {};

  if (user_id !== undefined) {
    const user = await getDb().collection("users").findOne({ user_id: Number(user_id) });
    if (!user) {
      res.status(400).json({ error: "Usuario no encontrado" });
      return;
    }
    update.user_id = Number(user_id);
  }

  if (movie_id !== undefined) {
    const movie = await getDb().collection("movies").findOne({ movie_id: Number(movie_id) });
    if (!movie) {
      res.status(400).json({ error: "Película no encontrada" });
      return;
    }
    update.movie_id = Number(movie_id);
  }

  if (type !== undefined) update.type = String(type);
  if (rating !== undefined) update.rating = Number(rating);
  if (price_paid !== undefined) update.price_paid = Number(price_paid);
  if (viewed_at !== undefined) update.viewed_at = new Date(viewed_at);

  const result = await getDb()
    .collection("interactions")
    .findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: update },
      { returnDocument: "after" }
    );

  if (!result) {
    res.status(404).json({ error: "Interacción no encontrada" });
    return;
  }
  res.json(serialize(result as Record<string, unknown>));
});

router.delete("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }
  const result = await getDb()
    .collection("interactions")
    .deleteOne({ _id: new ObjectId(req.params.id) });
  if (result.deletedCount === 0) {
    res.status(404).json({ error: "Interacción no encontrada" });
    return;
  }
  res.json({ ok: true });
});

export default router;
