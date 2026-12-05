import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric value up from zero the first time it scrolls into view.
 * Accepts strings like "180+", "99.2%", "2.4M+", "24/7" — it animates the
 * leading number and keeps any prefix/suffix text intact.
 */
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(() => formatFromProgress(value, 0));
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            observer.unobserve(entry.target);
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setDisplay(formatFromProgress(value, eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}

/** Scales the first number in `value` by progress (0..1), preserving text around it. */
function formatFromProgress(value: string, progress: number): string {
  const match = value.match(/\d+(\.\d+)?/);
  if (!match) return value;
  const numStr = match[0];
  const target = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const current = (target * progress).toFixed(decimals);
  return value.replace(numStr, current);
}
