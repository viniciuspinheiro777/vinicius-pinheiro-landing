import * as Icons from "lucide-react";
import { X, Check } from "lucide-react";
import { BlurText } from "./BlurText";
import { PAINS } from "@/lib/constants";

type IconName = keyof typeof Icons;

export function Pourquoi() {
  return (
    <section
      className="relative py-16 md:py-24 px-[var(--gutter)]"
      style={{ background: "linear-gradient(180deg, transparent 0%, hsl(250 28% 5%) 100%)" }}
    >
      <div className="max-w-[var(--max)] mx-auto">
        {/* Header */}
        <div className="mb-10 md:mb-14 max-w-[60ch]">
          <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
            <span className="size-1.5 rounded-full bg-violet animate-pulse" />
            <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
              Por que comigo
            </span>
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,4.8vw,56px)] leading-[1.12] tracking-[-0.01em] pb-[0.1em]">
            <BlurText
              text="As dores que o mercado normaliza."
              as="span"
              className="block"
            />
            <BlurText
              text="O que eu faço diferente."
              as="span"
              className="block grad-text"
              delay={0.2}
            />
          </h2>
          <p className="mt-5 text-foreground/70 text-[15px] md:text-base leading-relaxed">
            Quatro problemas comuns em mídia paga, com a forma como eu opero ao lado.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((p, idx) => {
            const Icon = Icons[p.icon as IconName] as React.ComponentType<{
              className?: string;
            }>;
            return (
              <article
                key={p.promise}
                className="glass glow-card rounded-2xl p-6 relative overflow-hidden"
              >
                {/* Big number */}
                <div className="absolute top-4 right-5 font-display font-bold text-5xl text-foreground/[0.06] select-none">
                  0{idx + 1}
                </div>

                {/* Icon */}
                <div className="tone-violet rounded-xl size-12 flex items-center justify-center mb-5">
                  {Icon && <Icon className="size-5" />}
                </div>

                {/* Pain */}
                <div className="flex items-start gap-2 mb-3">
                  <span className="mt-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[hsl(0_60%_45%)]/15">
                    <X className="size-2.5 text-[hsl(0_70%_60%)]" />
                  </span>
                  <p className="text-[13px] text-foreground/45 line-through decoration-foreground/30 leading-snug">
                    {p.pain}
                  </p>
                </div>

                {/* Promise */}
                <div className="flex items-start gap-2 mb-3">
                  <span className="mt-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-green/15">
                    <Check className="size-2.5 text-green" />
                  </span>
                  <h3 className="font-display font-semibold text-lg md:text-xl leading-snug tracking-tight">
                    {p.promise}
                  </h3>
                </div>

                {/* Body */}
                <p className="text-[14px] text-foreground/65 leading-relaxed">
                  {p.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
