import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { FeatureIcon } from "@/components/site/feature-icon";
import { FeatureVisual } from "@/components/site/feature-visual";
import { Reveal } from "@/components/motion/reveal";
import { features } from "@/lib/features-data";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Academiq's LMS, mock test platform, discussion forum, live classes, analytics, and admin tools built for coaching institutes.",
};

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-16 pb-8 sm:pt-24 sm:pb-12">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Platform
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              One platform, six systems your institute already runs on
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Academiq replaces the spreadsheets, chat groups, and disconnected
              tools coaching institutes cobble together — with infrastructure
              designed for how academic operations actually work.
            </p>
          </Reveal>
        </Container>
      </section>

      {features.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className="scroll-mt-24 py-16 sm:py-20"
        >
          <Container>
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-brand text-white">
                  <FeatureIcon icon={feature.icon} size={24} weight="bold" />
                </div>
                <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-primary">
                  {feature.tagline}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                  {feature.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#10B981]"
                      />
                      <span className="text-sm leading-relaxed text-foreground">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 inline-flex items-baseline gap-2 rounded-2xl border border-border bg-card px-5 py-3">
                  <span className="font-mono text-xl font-bold text-foreground">
                    {feature.stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {feature.stat.label}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <FeatureVisual id={feature.id} />
              </Reveal>
            </div>
          </Container>
          {index < features.length - 1 && (
            <Container className="mt-16 sm:mt-20">
              <div className="border-t border-border" />
            </Container>
          )}
        </section>
      ))}

      <section className="pb-24 sm:pb-28">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-card px-8 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              See all six systems working together
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
              Book a walkthrough tailored to your batches, faculty structure,
              and existing tools.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 cursor-pointer rounded-full bg-gradient-brand px-7 text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="/contact">
                Book a demo
                <ArrowUpRight weight="bold" />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
