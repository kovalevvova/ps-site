"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 10, suffix: "+", label: "лет опыта" },
  { value: 500, suffix: "+", label: "объектов сдано" },
  { value: 150, suffix: "+", label: "клиентов и партнёров" },
  { value: 24, suffix: "/7", label: "на связи" },
];

type CounterProps = {
  value: number;
  suffix: string;
};

function Counter({ value, suffix }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    if (reduceMotion) {
      setCount(value);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {count}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[#3b82f6]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-8 px-3 sm:px-4 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/40 sm:text-sm sm:normal-case sm:tracking-normal">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
