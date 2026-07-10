"use client";

import type { ElementType, ReactNode } from "react";
import { useReveal, type RevealOptions } from "@/hooks/useReveal";

type RevealProps = RevealOptions & {
  as?: ElementType;
  className?: string;
  id?: string;
  children: ReactNode;
};

export function Reveal({
  as: Tag = "div",
  className,
  id,
  children,
  ...opts
}: RevealProps) {
  const ref = useReveal<HTMLElement>(opts);
  const Component = Tag as ElementType;
  return (
    <Component ref={ref} className={className} id={id}>
      {children}
    </Component>
  );
}
