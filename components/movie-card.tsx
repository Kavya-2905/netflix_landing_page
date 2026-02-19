"use client";

import { useState } from "react";
import { Play, Plus, ThumbsUp, ChevronDown } from "lucide-react";
import { type Movie, getImageUrl } from "@/lib/tmdb";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const [hovered, setHovered] = useState(false);
  const posterUrl = getImageUrl(movie.poster_path, "w342");

  return (
    <div
      className="group relative flex-shrink-0 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[2/3] w-36 overflow-hidden rounded transition-transform duration-300 group-hover:scale-105 md:w-44 lg:w-48">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
            No Image
          </div>
        )}

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background via-background/50 to-transparent p-3 transition-opacity ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-foreground">
            {movie.title}
          </h3>
          <div className="mb-2 flex items-center gap-2 text-xs">
            <span className="font-medium text-green-400">
              {Math.round(movie.vote_average * 10)}%
            </span>
            <span className="text-muted-foreground">
              {movie.release_date?.slice(0, 4)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background hover:bg-foreground/80"
              aria-label="Play"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
            </button>
            <button
              className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/40 text-foreground hover:border-foreground"
              aria-label="Add to My List"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/40 text-foreground hover:border-foreground"
              aria-label="Like"
            >
              <ThumbsUp className="h-3.5 w-3.5" />
            </button>
            <button
              className="ml-auto flex h-7 w-7 items-center justify-center rounded-full border border-foreground/40 text-foreground hover:border-foreground"
              aria-label="More Info"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
