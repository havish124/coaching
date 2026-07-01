import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Container } from "@/components/site/container";
import { PricingCards } from "@/components/site/pricing-cards";
import { Reveal } from "@/components/motion/reveal";
import { comparisonRows, faqs } from "@/lib/pricing-data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for coaching centers, institutes, and training academies. Start free, scale as you grow.",
};

function ComparisonCell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check size={18} weight="bold" className="mx-auto text-primary" />
    ) : (
      <Minus size={18} className="mx-auto text-muted-foreground/40" />
    );
  }
  return <span className="text-sm text-foreground">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <section className="pt-16 pb-8 sm:pt-24 sm:pb-12">
        <Container className="max-w-2xl text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Pricing
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Simple pricing that scales with your institute
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Start with a 14-day free trial. No credit card required. Upgrade
              as your student base and branches grow.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24 sm:pb-28">
        <Container>
          <PricingCards />
        </Container>
      </section>

      {/* Comparison table */}
      <section className="border-t border-border bg-card py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Compare plans in detail
            </h2>
          </Reveal>

          <Reveal className="mt-12 overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-sm font-semibold text-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Starter
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-primary">
                    Growth
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {row.label}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.starter} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.growth} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ComparisonCell value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-24 sm:py-28">
        <Container className="max-w-3xl">
          <Reveal className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.question} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24 sm:pb-28">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-card px-8 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Still deciding which plan fits?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
              Talk to our team — we&rsquo;ll help you map Academiq to your
              batches, branches, and budget.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 cursor-pointer rounded-full bg-gradient-brand px-7 text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="/contact">
                Talk to sales
                <ArrowUpRight weight="bold" />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
