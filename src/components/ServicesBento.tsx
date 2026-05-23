import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "./BlurText";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type IconName = keyof typeof Icons;

const layoutFor = (i: number) => "";

export function ServicesBento() {
  return (
    <section
      id="servicos"
      className="relative py-16 md:py-24 px-[var(--gutter)]"
    >
      <div className="max-w-[var(--max)] mx-auto">
        {/* Header */}
        <div className="mb-10 md:mb-14 max-w-[60ch]">
          <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
            <span className="size-1.5 rounded-full bg-gold animate-pulse" />
            <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
              Entregas
            </span>
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,4.8vw,56px)] leading-[1.12] tracking-[-0.01em] pb-[0.1em]">
            <BlurText text="Tudo que sua operação" as="span" className="block" />
            <BlurText
              text="de Google Ads precisa."
              as="span"
              className="block grad-text"
              delay={0.2}
            />
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid gap-5 md:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = Icons[s.icon as IconName] as React.ComponentType<{
              className?: string;
            }>;
            const toneClass = s.tone === "gold" ? "tone-gold" : "tone-violet";

            return (
              <article
                key={s.title}
                className={cn(
                  "glass glow-card rounded-2xl p-6 md:p-7 relative group flex flex-col",
                  layoutFor(i)
                )}
              >
                {/* arrow */}
                <ArrowUpRight className="absolute top-5 right-5 size-4 text-foreground/30 group-hover:text-foreground/60 group-hover:scale-110 transition-all" />

                {/* Icon */}
                <div
                  className={cn(
                    "rounded-xl size-12 md:size-14 flex items-center justify-center mb-5",
                    toneClass
                  )}
                >
                  {Icon && <Icon className="size-5 md:size-6" />}
                </div>

                {/* Bullet */}
                <span
                  className={cn(
                    "font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.18em] mb-3 inline-block",
                    s.tone === "gold" ? "text-gold" : "text-violet"
                  )}
                >
                  {s.bullet}
                </span>

                {/* Title */}
                <h3 className="font-display font-semibold text-xl md:text-2xl leading-tight tracking-tight mb-3">
                  {s.title}
                </h3>

                {/* Body */}
                <p className="text-[14px] md:text-[15px] text-foreground/70 leading-relaxed">
                  {s.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
