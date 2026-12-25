import usePageMeta from "@/lib/usePageMeta";
import { Home, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  usePageMeta({ title: "Page Not Found" });
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-primary py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(212,175,55,0.25), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-xl px-5 text-center">
        <p className="font-display text-7xl font-extrabold text-gradient-gold sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
          This Page Took a Wrong Turn
        </h1>
        <p className="mx-auto mt-4 max-w-md text-white/80">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back on the path.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="gold" size="lg" icon={Home}>
            Back to Home
          </Button>
          <Button href="/programs" variant="ghost" size="lg" icon={ArrowLeft}>
            View Programs
          </Button>
        </div>
      </div>
    </section>
  );
}