import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border px-4 py-10 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-6 text-sm text-muted-foreground md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link href="#" className="hover:text-foreground transition-colors">Audio Description</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Investor Relations</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Legal Notices</Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="#" className="hover:text-foreground transition-colors">Help Centre</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Jobs</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Cookie Preferences</Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="#" className="hover:text-foreground transition-colors">Gift Cards</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Corporate Information</Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="#" className="hover:text-foreground transition-colors">Media Centre</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact Us</Link>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          Powered by TMDB API. This is a demo project.
        </p>
      </div>
    </footer>
  );
}
