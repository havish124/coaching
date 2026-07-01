"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { plans } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";

export function PricingCards() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-border bg-card p-1.5">
        <button
          type="button"
          onClick={() => setAnnual(false)}
          className={cn(
            "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors",
            !annual
              ? "bg-gradient-brand text-white"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setAnnual(true)}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
            annual
              ? "bg-gradient-brand text-white"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          Annual
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
              annual ? "bg-white/20 text-white" : "bg-accent text-accent-foreground",
            )}
          >
            Save 20%
          </span>
        </button>
      </div>

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <StaggerItem key={plan.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-7",
                  plan.highlighted
                    ? "border-primary/40 bg-card shadow-[0_30px_70px_-25px_rgba(79,70,229,0.45)]"
                    : "border-border bg-card",
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-brand px-3.5 py-1 text-xs font-semibold text-white">
                    <Sparkle size={13} weight="fill" />
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  {price ? (
                    <>
                      <span className="font-mono text-4xl font-bold text-foreground">
                        ${price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        /month
                      </span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-foreground">
                      Custom
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {plan.limits}
                </p>

                <Button
                  asChild
                  className={cn(
                    "mt-7 h-11 cursor-pointer rounded-full text-sm",
                    plan.highlighted
                      ? "bg-gradient-brand text-white shadow-[0_10px_25px_-8px_rgba(79,70,229,0.55)] hover:scale-[1.02]"
                      : "",
                  )}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  <Link href="/contact">{plan.cta}</Link>
                </Button>

                <ul className="mt-7 space-y-3 border-t border-border pt-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <span className="text-sm text-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
