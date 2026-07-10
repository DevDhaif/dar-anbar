"use client";

import dynamic from "next/dynamic";
import { type RefObject } from "react";

const SmokeCanvas = dynamic(
  () => import("./SmokeCanvas").then((m) => m.SmokeCanvas),
  { ssr: false },
);

export function HeroSmoke({
  showCanvas,
  condense,
}: {
  showCanvas: boolean;
  condense: RefObject<number>;
}) {
  return (
    <div
      data-hero="smoke"
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    >
      <div
        className="glow-pulse absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 58% at 50% 56%, rgba(201,150,46,0.18), transparent 72%)",
        }}
      />
      <span
        className="smoke-blob absolute left-[26%] top-[38%] h-[64%] w-[52%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(169,158,147,0.42), transparent 68%)",
          ["--drift" as string]: "20s",
        }}
      />
      <span
        className="smoke-blob absolute left-[44%] top-[24%] h-[52%] w-[44%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(169,158,147,0.32), transparent 66%)",
          ["--drift" as string]: "26s",
          ["--drift-delay" as string]: "-8s",
        }}
      />
      <span
        className="smoke-blob absolute left-[34%] top-[52%] h-[44%] w-[40%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(169,158,147,0.28), transparent 66%)",
          ["--drift" as string]: "23s",
          ["--drift-delay" as string]: "-13s",
        }}
      />
      {showCanvas ? (
        <SmokeCanvas condense={condense} className="absolute inset-0" />
      ) : null}
    </div>
  );
}
