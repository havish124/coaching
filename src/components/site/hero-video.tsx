"use client";

import { useRef, useState } from "react";
import { SpeakerHigh, SpeakerX } from "@phosphor-icons/react/dist/ssr";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#0B1120]">
      <video
        ref={videoRef}
        className="size-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* legibility overlay */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent" />

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute background video" : "Mute background video"}
        aria-pressed={!muted}
        className="absolute bottom-6 right-6 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
      >
        {muted ? (
          <SpeakerX size={18} weight="bold" />
        ) : (
          <SpeakerHigh size={18} weight="bold" />
        )}
      </button>
    </div>
  );
}
