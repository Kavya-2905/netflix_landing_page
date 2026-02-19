"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Monitor, Download, Users, Sparkles } from "lucide-react";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleGetStarted = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push(`/signup?email=${encodeURIComponent(email)}`);
    } else {
      router.push("/signup");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-5 lg:px-12">
        <span className="text-2xl font-bold tracking-tighter text-primary lg:text-3xl">
          CINESTREAM
        </span>
        <Link
          href="/login"
          className="rounded bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Sign In
        </Link>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="mb-6 text-pretty text-lg text-muted-foreground md:text-xl">
            Starts free. Stream anywhere. Cancel anytime.
          </p>
          <p className="mb-5 text-sm text-muted-foreground">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <form
            onSubmit={handleGetStarted}
            className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="hero-email" className="sr-only">Email address</label>
            <input
              id="hero-email"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded bg-input px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get Started
              <ChevronRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </section>

      {/* Divider */}
      <div className="h-2 bg-border/50" />

      {/* Features Section */}
      <section className="px-4 py-20 lg:px-12">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:gap-16">
          <FeatureCard
            icon={<Monitor className="h-10 w-10 text-primary" />}
            title="Watch everywhere"
            description="Stream on your phone, tablet, laptop, and TV. Enjoy unlimited viewing on any device."
          />
          <FeatureCard
            icon={<Download className="h-10 w-10 text-primary" />}
            title="Download your shows"
            description="Save your favorites easily and always have something to watch offline."
          />
          <FeatureCard
            icon={<Users className="h-10 w-10 text-primary" />}
            title="Create profiles for kids"
            description="Send kids on adventures with their favorite characters in a space made just for them."
          />
          <FeatureCard
            icon={<Sparkles className="h-10 w-10 text-primary" />}
            title="Personalized for you"
            description="Discover movies and shows tailored to your taste with our smart recommendation engine."
          />
        </div>
      </section>

      {/* Divider */}
      <div className="h-2 bg-border/50" />

      {/* CTA Section */}
      <section className="px-4 py-20 text-center lg:px-12">
        <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
          Ready to start streaming?
        </h2>
        <p className="mb-8 text-muted-foreground">
          Join today. Cancel anytime.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 rounded bg-primary px-8 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get Started
          <ChevronRight className="h-5 w-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 text-center lg:px-12">
        <p className="text-sm text-muted-foreground">
          Powered by TMDB API. This is a demo project.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
