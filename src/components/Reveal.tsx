"use client";

import React from "react";

interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "fade";
  delay?: number;
  className?: string;
}

/**
 * Wrapper declarativo que delega al motor único ScrollReveal ([data-reveal]).
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  return (
    <div
      data-reveal={direction}
      data-reveal-delay={delay > 0 ? delay : undefined}
      className={className || undefined}
    >
      {children}
    </div>
  );
}
