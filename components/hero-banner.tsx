"use client";

import { useState, useEffect } from "react";
import { Play, Info } from "lucide-react";
import { type Movie, getBackdropUrl } from "@/lib/tmdb";

interface HeroBannerProps {
  movies: Movie[];
}

export function HeroBanner({ movies }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);

  const featured = movies.slice(0, 5);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featured.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [featured.length]);

  const movie = featured[current];
  if (!movie) return null;

  const backdropUrl = getBackdropUrl(movie.backdrop_path);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      {backdropUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />

      {/* Content */}
      <div className="relative flex h-full flex-col justify-end px-4 pb-32 lg:px-12">
        <div className="max-w-2xl">
          <h1 className="mb-3 text-balance text-4xl font-bold text-foreground drop-shadow-lg md:text-5xl lg:text-6xl">
            {movie.title}
          </h1>
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-semibold text-green-400">
              {Math.round(movie.vote_average * 10)}% Match
            </span>
            <span className="text-sm text-muted-foreground">
              {movie.release_date?.slice(0, 4)}
            </span>
          </div>
          <p className="mb-6 line-clamp-3 text-pretty text-sm leading-relaxed text-foreground/80 md:text-base lg:max-w-lg">
            {movie.overview}
          </p>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded bg-foreground px-6 py-2.5 font-semibold text-background transition-colors hover:bg-foreground/80">
              <Play className="h-5 w-5 fill-current" />
              Play
            </button>
            <button className="flex items-center gap-2 rounded bg-secondary/80 px-6 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary">
              <Info className="h-5 w-5" />
              More Info
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-20 right-4 flex gap-1.5 lg:right-12">
          {featured.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all ${
                i === current ? "w-8 bg-foreground" : "w-4 bg-foreground/30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
