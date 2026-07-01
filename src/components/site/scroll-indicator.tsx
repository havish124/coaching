"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

export function ScrollIndicator({ targetId }: { targetId: string }) {
  const shouldReduceMotion = useReducedMotion();

  function handleClick() {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to explore Academiq"
      className="group absolute inset-x-0 bottom-7 z-10 mx-auto flex w-fit cursor-pointer flex-col items-center gap-1.5 text-white/70 transition-colors hover:text-white"
    >
      <span className="text-xs font-medium tracking-wide">Scroll to explore</span>
      <motion.span
        animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <CaretDown size={18} weight="bold" />
      </motion.span>
    </button>
  );
}
