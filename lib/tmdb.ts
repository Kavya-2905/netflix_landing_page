const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getImageUrl(path: string | null, size: string = "w500") {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(path: string | null) {
  return getImageUrl(path, "original");
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  media_type?: string;
}

export interface MovieResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

async function tmdbFetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) throw new Error("TMDB_API_KEY is not configured");

  const searchParams = new URLSearchParams({ api_key: apiKey, ...params });
  const res = await fetch(`${TMDB_BASE_URL}${endpoint}?${searchParams}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
}

export async function getTrending() {
  return tmdbFetch<MovieResponse>("/trending/movie/week");
}

export async function getPopular() {
  return tmdbFetch<MovieResponse>("/movie/popular");
}

export async function getTopRated() {
  return tmdbFetch<MovieResponse>("/movie/top_rated");
}

export async function getNowPlaying() {
  return tmdbFetch<MovieResponse>("/movie/now_playing");
}

export async function getUpcoming() {
  return tmdbFetch<MovieResponse>("/movie/upcoming");
}

export async function getMoviesByGenre(genreId: number) {
  return tmdbFetch<MovieResponse>("/discover/movie", {
    with_genres: String(genreId),
    sort_by: "popularity.desc",
  });
}

export async function searchMovies(query: string) {
  return tmdbFetch<MovieResponse>("/search/movie", { query });
}

export const GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
