import type { Metadata } from "next";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Academiq platform.",
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Legal
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated July 1, 2026
        </p>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <p>
            This is placeholder legal content for demonstration purposes.
            Replace this page with your organization&rsquo;s actual terms of
            service, reviewed by legal counsel, before launching publicly.
          </p>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Use of the platform
            </h2>
            <p className="mt-2">
              Access to Academiq is granted per the subscription plan
              selected by your institute, subject to the usage limits
              described on the pricing page.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Account responsibilities
            </h2>
            <p className="mt-2">
              Institutes are responsible for maintaining the accuracy of
              student records and for the conduct of users under their
              account.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Contact
            </h2>
            <p className="mt-2">
              Questions about these terms can be directed to
              hello@academiq.io.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
