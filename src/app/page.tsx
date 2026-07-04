import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Zap } from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BRAND } from "@/lib/config";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <BrandHeader />
      <main>
        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-emerald-400">
            First-Mover Advantage
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
            Most businesses aren&apos;t AI-ready yet.
            <span className="block text-emerald-400">You can be first.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Run a free infrastructure blueprint on your live website. See exactly
            what Google and AI assistants see — and what to fix first. No catch.
            Services start as low as $99/mo if you want us to build it.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="xl" asChild className="pulse-glow">
              <Link href="/audit">
                Run Free AI Audit
                <Zap className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={`tel:${BRAND.phone}`}>Call {BRAND.phoneDisplay}</a>
            </Button>
          </div>
        </section>

        <section className="border-y border-zinc-900 bg-zinc-900/30 py-16">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
            {[
              {
                icon: Sparkles,
                title: "Can AI recommend you?",
                desc: "Plain-English AI visibility score",
              },
              {
                icon: TrendingUp,
                title: "Can Google find you?",
                desc: "Search + speed analysis on your URL",
              },
              {
                icon: ArrowRight,
                title: "What to fix first",
                desc: "Two-package recommendation, not a menu",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="border-zinc-800">
                <CardContent className="pt-6">
                  <Icon className="mb-3 h-8 w-8 text-emerald-400" />
                  <h3 className="font-semibold text-zinc-100">{title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-zinc-50">
            Free audit. Honest upfront.
          </h2>
          <p className="mt-4 text-zinc-400">
            If you want someone to implement the solution, we hope you&apos;ll use
            us. We&apos;re ready to answer any questions before you commit to
            anything.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/audit">
              Start Your Blueprint
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </section>
      </main>
    </div>
  );
}
