export type Genre = { genre_id: number; name: string };
export type Actor = { actor_id: number; name: string };
export type User = {
  user_id: number;
  first_name: string;
  last_name: string;
  country: string;
};
export type MovieOption = { movie_id: number; title: string; year: number };

export type Movie = {
  movie_id: number;
  title: string;
  year: number;
  genre_id: number;
  genre_name: string;
  actor_ids: number[];
  list_price: number;
};

export type Interaction = {
  _id: string;
  user_id: number;
  movie_id: number;
  type: string;
  rating: number | null;
  price_paid: number;
  viewed_at: string;
};
