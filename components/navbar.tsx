"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, ChevronDown, LogOut, User } from "lucide-react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();

  const { data: session, mutate } = useSWR("/api/auth/session", fetcher);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    mutate();
    router.push("/login");
  }, [mutate, router]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        router.push(`/browse?search=${encodeURIComponent(searchQuery.trim())}`);
        setSearchOpen(false);
      }
    },
    [searchQuery, router]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 transition-colors duration-300 lg:px-12 ${
        scrolled ? "bg-background" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-6">
        <Link href="/browse" className="text-primary text-2xl font-bold tracking-tighter lg:text-3xl">
          CINESTREAM
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          <Link href="/browse" className="text-foreground/80 hover:text-foreground text-sm transition-colors">
            Home
          </Link>
          <Link href="/browse?category=trending" className="text-foreground/80 hover:text-foreground text-sm transition-colors">
            Trending
          </Link>
          <Link href="/browse?category=top-rated" className="text-foreground/80 hover:text-foreground text-sm transition-colors">
            Top Rated
          </Link>
          <Link href="/browse?category=upcoming" className="text-foreground/80 hover:text-foreground text-sm transition-colors">
            Upcoming
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {searchOpen ? (
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="border-foreground/40 flex items-center gap-2 border bg-background/80 px-3 py-1.5">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Titles, people, genres"
                className="w-40 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none lg:w-56"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
          </form>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="text-foreground/80 hover:text-foreground transition-colors"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
        )}

        <button className="hidden text-foreground/80 hover:text-foreground transition-colors md:block" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </button>

        {session?.user ? (
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-1.5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-semibold">
                {session.user.uname?.[0]?.toUpperCase() || "U"}
              </div>
              <ChevronDown className={`h-4 w-4 text-foreground/70 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 w-52 rounded border border-border bg-card p-2 shadow-xl">
                <div className="border-b border-border px-3 py-2">
                  <p className="text-sm font-medium text-card-foreground">{session.user.uname}</p>
                  <p className="text-xs text-muted-foreground">{session.user.email}</p>
                </div>
                <button
                  onClick={() => { setProfileOpen(false); router.push("/profile"); }}
                  className="mt-1 flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-card-foreground hover:bg-secondary"
                >
                  <User className="h-4 w-4" />
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-card-foreground hover:bg-secondary"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="rounded bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
