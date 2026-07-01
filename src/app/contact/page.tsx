import type { Metadata } from "next";
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/site/container";
import { NotionEmbed } from "@/components/site/notion-embed";
import { Reveal } from "@/components/motion/reveal";

const ENQUIRY_FORM_URL =
  "https://season-sale-05c.notion.site/ebd//3902addd61fb804bbf3ccfaf4236bf5e";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the Academiq team about bringing your coaching center, institute, or training academy onto one platform.",
};

const contactDetails = [
  {
    icon: EnvelopeSimple,
    label: "Email",
    value: "hello@academiq.io",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (415) 555-0148",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "548 Market Street, San Francisco, CA 94104",
  },
];

const nextSteps = [
  {
    step: "01",
    title: "We respond within 1 business day",
    description: "A member of our team reviews your message and reaches out directly.",
  },
  {
    step: "02",
    title: "30-minute discovery call",
    description: "We learn about your batches, branches, and current workflow.",
  },
  {
    step: "03",
    title: "Tailored demo & trial setup",
    description: "See Academiq configured around your actual courses and data.",
  },
];

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-16 lg:grid-cols-5 lg:gap-12">
          <Reveal className="lg:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Contact
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Let&rsquo;s talk about your institute
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Tell us about your batches, branches, and what&rsquo;s slowing
              you down today. We&rsquo;ll show you exactly how Academiq maps
              to your operation.
            </p>

            <div className="mt-10">
              <NotionEmbed src={ENQUIRY_FORM_URL} title="Academiq enquiry form" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-card p-7">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Get in touch directly
              </h2>
              <ul className="mt-5 space-y-5">
                {contactDetails.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <detail.icon size={18} weight="bold" />
                    </span>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {detail.label}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {detail.value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-3xl border border-border bg-card p-7">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <Clock size={16} />
                What happens next
              </div>
              <ol className="mt-5 space-y-6">
                {nextSteps.map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="font-mono text-sm font-semibold text-primary">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
