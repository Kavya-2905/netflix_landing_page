"use client";

import useSWR from "swr";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { User, Mail, Phone, Calendar, Shield, Loader2 } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isLoading } = useSWR("/api/auth/session", fetcher);

  useEffect(() => {
    if (!isLoading && !session?.user) {
      router.push("/login");
    }
  }, [isLoading, session, router]);

  if (isLoading || !session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  const { user } = session;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background px-4 pt-24 pb-12 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-8 text-3xl font-bold text-foreground">Profile</h1>

          <div className="rounded-lg border border-border bg-card p-6 md:p-8">
            {/* Avatar */}
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-primary text-3xl font-bold text-primary-foreground">
                {user.uname?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-card-foreground">{user.uname}</h2>
                <p className="text-sm text-muted-foreground">Member</p>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <User className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">User ID</p>
                  <p className="text-sm font-medium text-card-foreground">{user.uid}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <User className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Username</p>
                  <p className="text-sm font-medium text-card-foreground">{user.uname}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-card-foreground">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-card-foreground">
                    {user.phone || "Not set"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Member Since</p>
                  <p className="text-sm font-medium text-card-foreground">
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
                <Shield className="h-5 w-5 text-green-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Password</p>
                  <p className="text-sm font-medium text-card-foreground">
                    Encrypted with bcrypt (12 rounds)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
