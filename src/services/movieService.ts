import type { Movie } from "../types/movie";
import axios from "axios";

interface MovieResponse {
  total_pages: number;
  results: Movie[];
}

export const fetchMovies = async (
  query: string,
  page: number,
): Promise<MovieResponse> => {
  const key = import.meta.env.VITE_TMDB_TOKEN;

  const response = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: { query, page },
      headers: {
        Authorization: `Bearer ${key}`,
      },
    },
  );
  return response.data;
};
