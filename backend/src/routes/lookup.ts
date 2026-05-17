import { Router } from "express";
import { getDb } from "../db/connection";

const router = Router();

router.get("/genres", async (_req, res) => {
  const genres = await getDb()
    .collection("genres")
    .find({})
    .sort({ genre_id: 1 })
    .toArray();
  res.json(genres);
});

router.get("/actors", async (_req, res) => {
  const actors = await getDb()
    .collection("actors")
    .find({})
    .sort({ actor_id: 1 })
    .toArray();
  res.json(actors);
});

router.get("/users", async (_req, res) => {
  const users = await getDb()
    .collection("users")
    .find({})
    .sort({ user_id: 1 })
    .toArray();
  res.json(users);
});

router.get("/movies", async (_req, res) => {
  const movies = await getDb()
    .collection("movies")
    .find({}, { projection: { movie_id: 1, title: 1, year: 1 } })
    .sort({ movie_id: 1 })
    .toArray();
  res.json(movies);
});

export default router;
