import { Router } from "express";
import { getDb } from "../db/connection";

const router = Router();

function buildFilter(query: Record<string, unknown>) {
  const filter: Record<string, unknown> = {};

  const q = typeof query.q === "string" ? query.q.trim() : "";
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { genre_name: { $regex: q, $options: "i" } },
    ];
  }

  if (query.genre_id !== undefined && query.genre_id !== "") {
    filter.genre_id = Number(query.genre_id);
  }

  if (query.year !== undefined && query.year !== "") {
    filter.year = Number(query.year);
  }

  return filter;
}

router.get("/", async (req, res) => {
  const filter = buildFilter(req.query as Record<string, unknown>);
  const movies = await getDb()
    .collection("movies")
    .find(filter)
    .sort({ movie_id: 1 })
    .toArray();
  res.json(movies);
});

router.get("/:movieId", async (req, res) => {
  const movieId = Number(req.params.movieId);
  const movie = await getDb().collection("movies").findOne({ movie_id: movieId });
  if (!movie) {
    res.status(404).json({ error: "Película no encontrada" });
    return;
  }
  res.json(movie);
});

router.post("/", async (req, res) => {
  const { title, year, genre_id, actor_ids, list_price, movie_id } = req.body;

  if (!title || year === undefined || genre_id === undefined) {
    res.status(400).json({ error: "title, year y genre_id son obligatorios" });
    return;
  }

  const genre = await getDb().collection("genres").findOne({ genre_id: Number(genre_id) });
  if (!genre) {
    res.status(400).json({ error: "Género no encontrado" });
    return;
  }

  const db = getDb();
  let newId = Number(movie_id);
  if (!newId) {
    const last = await db
      .collection("movies")
      .find({})
      .sort({ movie_id: -1 })
      .limit(1)
      .toArray();
    newId = last.length ? (last[0].movie_id as number) + 1 : 1;
  }

  const doc = {
    movie_id: newId,
    title: String(title),
    year: Number(year),
    genre_id: Number(genre_id),
    genre_name: genre.name as string,
    actor_ids: Array.isArray(actor_ids)
      ? actor_ids.map((id: unknown) => Number(id))
      : [],
    list_price: list_price !== undefined ? Number(list_price) : 0,
  };

  try {
    await db.collection("movies").insertOne(doc);
    res.status(201).json(doc);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al crear";
    res.status(400).json({ error: message });
  }
});

router.put("/:movieId", async (req, res) => {
  const movieId = Number(req.params.movieId);
  const { title, year, genre_id, actor_ids, list_price } = req.body;

  const update: Record<string, unknown> = {};
  if (title !== undefined) update.title = String(title);
  if (year !== undefined) update.year = Number(year);
  if (list_price !== undefined) update.list_price = Number(list_price);
  if (actor_ids !== undefined) {
    update.actor_ids = Array.isArray(actor_ids)
      ? actor_ids.map((id: unknown) => Number(id))
      : [];
  }

  if (genre_id !== undefined) {
    const genre = await getDb().collection("genres").findOne({ genre_id: Number(genre_id) });
    if (!genre) {
      res.status(400).json({ error: "Género no encontrado" });
      return;
    }
    update.genre_id = Number(genre_id);
    update.genre_name = genre.name;
  }

  const result = await getDb()
    .collection("movies")
    .findOneAndUpdate({ movie_id: movieId }, { $set: update }, { returnDocument: "after" });

  if (!result) {
    res.status(404).json({ error: "Película no encontrada" });
    return;
  }
  res.json(result);
});

router.delete("/:movieId", async (req, res) => {
  const movieId = Number(req.params.movieId);
  const result = await getDb().collection("movies").deleteOne({ movie_id: movieId });
  if (result.deletedCount === 0) {
    res.status(404).json({ error: "Película no encontrada" });
    return;
  }
  res.json({ ok: true });
});

export default router;
