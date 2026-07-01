import Link from "next/link";
import {
  ArrowUpRight,
  PlayCircle,
  GraduationCap,
  Buildings,
  Certificate,
  Quotes,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/site/container";
import { HeroVideo } from "@/components/site/hero-video";
import { ScrollIndicator } from "@/components/site/scroll-indicator";
import { FeatureIcon } from "@/components/site/feature-icon";
import { Reveal, StaggerGroup, StaggerItem, AnimatedCounter } from "@/components/motion/reveal";
import { features } from "@/lib/features-data";
import { testimonials, trustedByLogos, stats } from "@/lib/testimonials-data";

const audiences = [
  {
    icon: Buildings,
    title: "Coaching centers",
    description:
      "Single-location centers running competitive exam batches who need to replace spreadsheets and WhatsApp with real infrastructure.",
  },
  {
    icon: GraduationCap,
    title: "Institutes",
    description:
      "Multi-branch institutes that need centralized visibility into every batch, faculty, and student across every location.",
  },
  {
    icon: Certificate,
    title: "Training academies",
    description:
      "Skill and certification academies running structured cohorts that need testing, tracking, and credentialing built in.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
        <HeroVideo />

        <Container className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              For coaching centers, institutes &amp; training academies
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Run your coaching institute like a{" "}
              <span className="text-gradient-brand">modern software company</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/80">
              Academiq unifies your LMS, mock tests, live classes, doubt
              forums, and performance analytics into one platform — so your
              team stops stitching together spreadsheets and starts running
              operations.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 cursor-pointer rounded-full bg-gradient-brand px-7 text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Link href="/contact">
                  Book a demo
                  <ArrowUpRight weight="bold" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 cursor-pointer rounded-full border border-white/25 bg-white/10 px-7 text-base text-white backdrop-blur-md hover:bg-white/20"
              >
                <Link href="/features">
                  <PlayCircle weight="fill" />
                  See how it works
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/70">
              Trusted by 500+ institutes managing 2M+ students worldwide.
            </p>
          </Reveal>
        </Container>

        <ScrollIndicator targetId="trust-strip" />
      </section>

      {/* Trust strip */}
      <section id="trust-strip" className="scroll-mt-16 border-y border-border bg-card/60 py-10">
        <Container>
          <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Trusted by teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedByLogos.map((name) => (
              <span
                key={name}
                className="text-sm font-semibold tracking-tight text-muted-foreground/70 grayscale transition-colors hover:text-foreground"
              >
                {name}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Feature grid */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Everything your institute needs, in one platform
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Six systems your operations already depend on — finally
              connected instead of duct-taped together.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <StaggerItem
                key={feature.id}
                className={i === 0 || i === 4 ? "lg:col-span-2" : undefined}
              >
                <Link
                  href={`/features#${feature.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_-20px_rgba(79,70,229,0.35)]"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-white">
                    <FeatureIcon icon={feature.icon} size={22} weight="bold" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-mono font-semibold text-foreground">
                        {feature.stat.value}
                      </span>{" "}
                      {feature.stat.label}
                    </p>
                    <ArrowUpRight
                      size={16}
                      className="text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Use cases */}
      <section className="bg-card py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Built for how you actually operate
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you run one center or fifty branches, Academiq scales
              with your structure — not against it.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {audiences.map((a) => (
              <StaggerItem key={a.title}>
                <div className="h-full rounded-2xl border border-border bg-background p-7">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <a.icon size={22} weight="bold" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-20">
        <Container>
          <div className="rounded-3xl bg-gradient-brand px-8 py-14 sm:px-14">
            <StaggerGroup className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <StaggerItem key={stat.label} className="text-center">
                  <p className="font-mono text-3xl font-bold text-white sm:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-2 text-sm text-white/80">{stat.label}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Institutes see the difference fast
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                  <Quotes size={28} weight="fill" className="text-primary/30" />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="pb-24 sm:pb-28">
        <Container>
          <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-card px-8 py-16 text-center sm:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_100%,rgba(124,58,237,0.12)_0%,rgba(255,255,255,0)_100%)]"
            />
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-foreground">
              <ShieldCheck size={14} weight="fill" />
              SOC 2-ready infrastructure, built for education
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Ready to modernize your institute?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
              Book a 30-minute demo and see how Academiq maps to your batches,
              faculty, and existing workflows.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 cursor-pointer rounded-full bg-gradient-brand px-7 text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Link href="/contact">
                  Book a demo
                  <ArrowUpRight weight="bold" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 cursor-pointer rounded-full px-7 text-base"
              >
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
