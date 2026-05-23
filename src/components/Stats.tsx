import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { STATS } from "@/lib/constants";

function StatValue({ value }: { value: string }) {
  // Static for non-numeric or formatted values like "R$ 500k+", "+10k", "8"
  // Animate only if it's purely numeric
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  // simple parse: if value is like "8" we can tween it
  const numericMatch = value.match(/^(\d+)$/);

  useEffect(() => {
    if (!numericMatch || !inView) return;
    const target = parseInt(numericMatch[1], 10);
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(String(Math.round(target * eased)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setDisplay("0");
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, numericMatch]);

  return (
    <span ref={ref} className="grad-text">
      {display}
    </span>
  );
}

export function Stats() {
  return (
    <section
      id="resultados"
      className="relative py-14 md:py-20 px-[var(--gutter)]"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass glow-card rounded-3xl p-8 md:p-14 lg:p-16"
        >
          {/* mini header */}
          <div className="text-center mb-10 md:mb-14">
            <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-green animate-pulse" />
              <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
                Em operação
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-10 md:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-violet/15">
            {STATS.map((s) => (
              <div key={s.label} className="px-2 sm:px-6 text-center pt-10 sm:pt-0 first:pt-0">
                <div className="font-display font-semibold text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">
                  <StatValue value={s.value} />
                </div>
                <p className="mt-4 font-mono text-[11px] md:text-[12px] uppercase tracking-[.18em] text-foreground/65 leading-snug max-w-[24ch] mx-auto">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
