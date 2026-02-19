"use client";

import useSWR from "swr";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { HeroBanner } from "@/components/hero-banner";
import { MovieRow } from "@/components/movie-row";
import { Footer } from "@/components/footer";
import { type Movie, getImageUrl } from "@/lib/tmdb";
import { Loader2 } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

function SearchResults({ query }: { query: string }) {
  const { data, isLoading } = useSWR(
    query ? `/api/movies/search?q=${encodeURIComponent(query)}` : null,
    fetcher
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!data?.results?.length) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2">
        <p className="text-xl font-medium text-foreground">No results found</p>
        <p className="text-sm text-muted-foreground">
          Try searching for a different title
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 pt-24 lg:px-12">
      <h2 className="mb-6 text-2xl font-semibold text-foreground">
        Search results for &quot;{query}&quot;
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {data.results.map((movie: Movie) => (
          <div key={movie.id} className="group cursor-pointer">
            <div className="relative aspect-[2/3] overflow-hidden rounded transition-transform duration-200 group-hover:scale-105">
              {movie.poster_path ? (
                <img
                  src={getImageUrl(movie.poster_path, "w342")!}
                  alt={movie.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <p className="mt-2 line-clamp-1 text-sm text-foreground">
              {movie.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrowseContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search");

  const { data, isLoading } = useSWR("/api/movies", fetcher);

  if (searchQuery) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background">
          <SearchResults query={searchQuery} />
        </main>
        <Footer />
      </>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading movies...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <HeroBanner movies={data.trending || []} />
        <div className="-mt-24 relative z-10 flex flex-col gap-2">
          <MovieRow title="Trending Now" movies={data.trending} />
          <MovieRow title="Popular on CineStream" movies={data.popular} />
          <MovieRow title="Now Playing" movies={data.nowPlaying} />
          <MovieRow title="Top Rated" movies={data.topRated} />
          <MovieRow title="Upcoming" movies={data.upcoming} />
          <MovieRow title="Action" movies={data.action} />
          <MovieRow title="Comedy" movies={data.comedy} />
          <MovieRow title="Horror" movies={data.horror} />
          <MovieRow title="Sci-Fi" movies={data.sciFi} />
          <MovieRow title="Romance" movies={data.romance} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      }
    >
      <BrowseContent />
    </Suspense>
  );
}
