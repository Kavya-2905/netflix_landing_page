import { NextResponse } from "next/server";
import {
  getTrending,
  getPopular,
  getTopRated,
  getNowPlaying,
  getUpcoming,
  getMoviesByGenre,
} from "@/lib/tmdb";

export async function GET() {
  try {
    const [trending, popular, topRated, nowPlaying, upcoming, action, comedy, horror, sciFi, romance] =
      await Promise.all([
        getTrending(),
        getPopular(),
        getTopRated(),
        getNowPlaying(),
        getUpcoming(),
        getMoviesByGenre(28),
        getMoviesByGenre(35),
        getMoviesByGenre(27),
        getMoviesByGenre(878),
        getMoviesByGenre(10749),
      ]);

    return NextResponse.json({
      trending: trending.results,
      popular: popular.results,
      topRated: topRated.results,
      nowPlaying: nowPlaying.results,
      upcoming: upcoming.results,
      action: action.results,
      comedy: comedy.results,
      horror: horror.results,
      sciFi: sciFi.results,
      romance: romance.results,
    });
  } catch (error) {
    console.error("Movies API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch movies" },
      { status: 500 }
    );
  }
}
