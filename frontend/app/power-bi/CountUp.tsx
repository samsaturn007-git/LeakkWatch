"use client";

import * as React from "react";

/**
 * Animates a numeric value from 0 to `value` over `duration` ms using a
 * cubic ease-out curve. Falls back to the final value immediately when the
 * user has prefers-reduced-motion enabled.
 */
export function CountUp({
  value,
  duration = 700,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) {
  const [progress, setProgress] = React.useState(1);
  const display = progress * value;

  React.useEffect(() => {
    if (duration <= 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let raf = 0;
    const start = performance.now();
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setProgress(easeOut(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-IN");
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}
