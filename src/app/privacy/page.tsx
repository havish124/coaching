import type { Metadata } from "next";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Academiq collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Legal
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated July 1, 2026
        </p>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <p>
            This is placeholder legal content for demonstration purposes.
            Replace this page with your organization&rsquo;s actual privacy
            policy, reviewed by legal counsel, before launching publicly.
          </p>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Information we collect
            </h2>
            <p className="mt-2">
              Academiq collects account, institute, and student information
              necessary to provide the learning management, testing, and
              analytics services described on this site.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              How we use information
            </h2>
            <p className="mt-2">
              Data is used to operate the platform, provide support, and
              improve product features. We do not sell student or institute
              data to third parties.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Contact
            </h2>
            <p className="mt-2">
              Questions about this policy can be directed to
              hello@academiq.io.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
