import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Container } from "@/components/site/container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { leadership, values, trustBadges, companyStats } from "@/lib/about-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academiq's mission, team, and the security and trust commitments behind the platform coaching institutes run on.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 pb-8 sm:pt-24 sm:pb-12">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Academiq
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Building the operating layer for modern education businesses
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Coaching institutes run mission-critical operations on
              spreadsheets and chat groups. We think that infrastructure gap
              is worth closing properly.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Academiq started after watching the same pattern repeat across
              dozens of coaching institutes: brilliant faculty and highly
              motivated students, held back by operations running on
              spreadsheets, WhatsApp groups, and paper attendance sheets.
            </p>
            <p>
              None of the general-purpose LMS platforms on the market were
              built for the specific rhythm of competitive exam
              preparation — batches that run in cohorts, mock tests that need
              exam-grade rigor, and doubt-solving that can&rsquo;t wait for
              office hours. So we built one that is.
            </p>
            <p>
              Today, Academiq runs the daily operations of coaching centers,
              multi-branch institutes, and training academies across 14
              countries — from student enrollment to the mock test that gets
              them into the program they&rsquo;re working toward.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {companyStats.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <p className="font-mono text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-card py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How we think about the product
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((value, i) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-border bg-background p-7">
                  <span className="font-mono text-sm font-semibold text-primary">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Leadership
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {leadership.map((person) => (
              <StaggerItem key={person.name}>
                <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-7 text-center">
                  <Avatar className="size-16">
                    <AvatarFallback className="bg-gradient-brand text-base font-semibold text-white">
                      {person.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-base font-bold text-foreground">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {person.role}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Trust & security */}
      <section id="trust" className="scroll-mt-24 bg-card py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-foreground">
              <ShieldCheck size={14} weight="fill" />
              Security & trust
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Infrastructure your institute can depend on
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Student records, test data, and payments deserve the same rigor
              as any enterprise software system.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustBadges.map((badge) => (
              <StaggerItem key={badge.title}>
                <div className="h-full rounded-2xl border border-border bg-background p-6">
                  <ShieldCheck size={22} weight="fill" className="text-primary" />
                  <h3 className="mt-4 text-base font-bold text-foreground">
                    {badge.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-card px-8 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Want to see how we handle your data?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
              Our team can walk your compliance or IT lead through our
              security architecture in detail.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 cursor-pointer rounded-full bg-gradient-brand px-7 text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="/contact">
                Contact our team
                <ArrowUpRight weight="bold" />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
