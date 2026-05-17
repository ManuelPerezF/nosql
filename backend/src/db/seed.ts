import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Falta definir MONGODB_URI en el archivo .env");
}

const client = new MongoClient(uri);

async function main() {
  await client.connect();

  const db = client.db("moviestream");

  await db.dropDatabase();

  await db.createCollection("genres");
  await db.createCollection("actors");
  await db.createCollection("movies");
  await db.createCollection("users");
  await db.createCollection("interactions");

  await db.collection("genres").createIndex({ genre_id: 1 }, { unique: true });
  await db.collection("actors").createIndex({ actor_id: 1 }, { unique: true });
  await db.collection("movies").createIndex({ movie_id: 1 }, { unique: true });
  await db.collection("users").createIndex({ user_id: 1 }, { unique: true });

  await db.collection("movies").createIndex({ genre_id: 1 });
  await db.collection("movies").createIndex({ actor_ids: 1 });

  await db.collection("interactions").createIndex({ user_id: 1 });
  await db.collection("interactions").createIndex({ movie_id: 1 });
  await db.collection("interactions").createIndex({ user_id: 1, movie_id: 1 });
  await db.collection("interactions").createIndex({ viewed_at: 1 });
  await db.collection("interactions").createIndex({ type: 1 });

  await db.collection("genres").insertMany([
    { genre_id: 1, name: "Action" },
    { genre_id: 2, name: "Comedy" },
    { genre_id: 3, name: "Drama" },
    { genre_id: 4, name: "Science Fiction" },
    { genre_id: 5, name: "Horror" },
  ]);

  await db.collection("actors").insertMany([
    { actor_id: 1, name: "Daniel Torres" },
    { actor_id: 2, name: "Laura Méndez" },
    { actor_id: 3, name: "Carlos Rivera" },
    { actor_id: 4, name: "Sofía Castillo" },
    { actor_id: 5, name: "Miguel Herrera" },
    { actor_id: 6, name: "Ana López" },
    { actor_id: 7, name: "Jorge Salinas" },
    { actor_id: 8, name: "Valeria Cruz" },
    { actor_id: 9, name: "Pablo Santos" },
    { actor_id: 10, name: "Mariana Ríos" },
  ]);

  await db.collection("movies").insertMany([
    { movie_id: 1, title: "Urban Chase", year: 2021, genre_id: 1, genre_name: "Action", actor_ids: [1, 3], list_price: 59 },
    { movie_id: 2, title: "Last Mission", year: 2020, genre_id: 1, genre_name: "Action", actor_ids: [5, 7], list_price: 65 },
    { movie_id: 3, title: "Fast Horizon", year: 2022, genre_id: 1, genre_name: "Action", actor_ids: [1, 8], list_price: 70 },
    { movie_id: 4, title: "Weekend Trouble", year: 2019, genre_id: 2, genre_name: "Comedy", actor_ids: [2, 6], list_price: 45 },
    { movie_id: 5, title: "Family Plan", year: 2021, genre_id: 2, genre_name: "Comedy", actor_ids: [4, 9], list_price: 50 },
    { movie_id: 6, title: "Office Chaos", year: 2023, genre_id: 2, genre_name: "Comedy", actor_ids: [6, 10], list_price: 48 },
    { movie_id: 7, title: "Silent Letters", year: 2018, genre_id: 3, genre_name: "Drama", actor_ids: [2, 4], list_price: 55 },
    { movie_id: 8, title: "The Long Road", year: 2020, genre_id: 3, genre_name: "Drama", actor_ids: [3, 10], list_price: 60 },
    { movie_id: 9, title: "After the Rain", year: 2022, genre_id: 3, genre_name: "Drama", actor_ids: [6, 8], list_price: 58 },
    { movie_id: 10, title: "Solar Colony", year: 2021, genre_id: 4, genre_name: "Science Fiction", actor_ids: [1, 5], list_price: 75 },
    { movie_id: 11, title: "Digital Dreams", year: 2023, genre_id: 4, genre_name: "Science Fiction", actor_ids: [7, 8], list_price: 80 },
    { movie_id: 12, title: "Beyond Mars", year: 2022, genre_id: 4, genre_name: "Science Fiction", actor_ids: [3, 9], list_price: 78 },
    { movie_id: 13, title: "Dark House", year: 2019, genre_id: 5, genre_name: "Horror", actor_ids: [4, 5], list_price: 52 },
    { movie_id: 14, title: "Night Visitor", year: 2020, genre_id: 5, genre_name: "Horror", actor_ids: [8, 10], list_price: 54 },
    { movie_id: 15, title: "The Basement", year: 2021, genre_id: 5, genre_name: "Horror", actor_ids: [2, 7], list_price: 56 },
    { movie_id: 16, title: "City Heroes", year: 2023, genre_id: 1, genre_name: "Action", actor_ids: [1, 6], list_price: 68 },
    { movie_id: 17, title: "Laugh Factory", year: 2022, genre_id: 2, genre_name: "Comedy", actor_ids: [9, 10], list_price: 46 },
    { movie_id: 18, title: "Broken Bridge", year: 2020, genre_id: 3, genre_name: "Drama", actor_ids: [4, 6], list_price: 57 },
    { movie_id: 19, title: "Alien Signal", year: 2023, genre_id: 4, genre_name: "Science Fiction", actor_ids: [5, 8], list_price: 82 },
    { movie_id: 20, title: "Red Moon", year: 2022, genre_id: 5, genre_name: "Horror", actor_ids: [3, 7], list_price: 53 },
  ]);

  await db.collection("users").insertMany([
    { user_id: 1, first_name: "Juan", last_name: "García", country: "Mexico" },
    { user_id: 2, first_name: "María", last_name: "López", country: "Mexico" },
    { user_id: 3, first_name: "Carlos", last_name: "Ramírez", country: "United States" },
    { user_id: 4, first_name: "Ana", last_name: "Martínez", country: "United States" },
    { user_id: 5, first_name: "Luis", last_name: "Hernández", country: "Canada" },
    { user_id: 6, first_name: "Sofía", last_name: "Díaz", country: "Spain" },
    { user_id: 7, first_name: "Pedro", last_name: "Morales", country: "Mexico" },
    { user_id: 8, first_name: "Valeria", last_name: "Núñez", country: "United States" },
    { user_id: 9, first_name: "Diego", last_name: "Castro", country: "Canada" },
    { user_id: 10, first_name: "Camila", last_name: "Rojas", country: "Chile" },
    { user_id: 11, first_name: "Andrés", last_name: "Vega", country: "Colombia" },
    { user_id: 12, first_name: "Lucía", last_name: "Santos", country: "Argentina" },
    { user_id: 13, first_name: "Fernando", last_name: "Cruz", country: "Mexico" },
    { user_id: 14, first_name: "Paola", last_name: "Flores", country: "United States" },
    { user_id: 15, first_name: "Mateo", last_name: "Reyes", country: "Spain" },
  ]);

  await db.collection("interactions").insertMany([
    { user_id: 1, movie_id: 1, type: "view", rating: 4, price_paid: 59, viewed_at: new Date("2024-01-10") },
    { user_id: 1, movie_id: 10, type: "purchase", rating: 5, price_paid: 75, viewed_at: new Date("2024-01-15") },
    { user_id: 2, movie_id: 4, type: "view", rating: 3, price_paid: 45, viewed_at: new Date("2024-02-01") },
    { user_id: 3, movie_id: 11, type: "purchase", rating: 5, price_paid: 80, viewed_at: new Date("2024-02-05") },
    { user_id: 4, movie_id: 2, type: "view", rating: 4, price_paid: 65, viewed_at: new Date("2024-02-08") },
    { user_id: 5, movie_id: 8, type: "view", rating: 4, price_paid: 60, viewed_at: new Date("2024-02-12") },
    { user_id: 6, movie_id: 13, type: "purchase", rating: 3, price_paid: 52, viewed_at: new Date("2024-03-01") },
    { user_id: 7, movie_id: 17, type: "view", rating: 4, price_paid: 46, viewed_at: new Date("2024-03-04") },
    { user_id: 8, movie_id: 19, type: "purchase", rating: 5, price_paid: 82, viewed_at: new Date("2024-03-08") },
    { user_id: 9, movie_id: 6, type: "view", rating: 3, price_paid: 48, viewed_at: new Date("2024-03-11") },
    { user_id: 10, movie_id: 15, type: "view", rating: 4, price_paid: 56, viewed_at: new Date("2024-03-15") },
    { user_id: 11, movie_id: 12, type: "purchase", rating: 5, price_paid: 78, viewed_at: new Date("2024-03-18") },
    { user_id: 12, movie_id: 7, type: "view", rating: 4, price_paid: 55, viewed_at: new Date("2024-04-01") },
    { user_id: 13, movie_id: 3, type: "purchase", rating: 5, price_paid: 70, viewed_at: new Date("2024-04-05") },
    { user_id: 14, movie_id: 16, type: "view", rating: 4, price_paid: 68, viewed_at: new Date("2024-04-09") },
    { user_id: 15, movie_id: 18, type: "view", rating: 3, price_paid: 57, viewed_at: new Date("2024-04-11") },
    { user_id: 3, movie_id: 20, type: "purchase", rating: 4, price_paid: 53, viewed_at: new Date("2024-04-15") },
    { user_id: 4, movie_id: 5, type: "view", rating: 4, price_paid: 50, viewed_at: new Date("2024-04-18") },
    { user_id: 8, movie_id: 14, type: "view", rating: 3, price_paid: 54, viewed_at: new Date("2024-04-21") },
    { user_id: 14, movie_id: 11, type: "purchase", rating: 5, price_paid: 80, viewed_at: new Date("2024-04-25") },
  ]);

  console.log("Base de datos MovieStream creada");
  await client.close();
}

main().catch(async (error) => {
  console.error("Error:", error);
  await client.close();
  process.exit(1);
});
