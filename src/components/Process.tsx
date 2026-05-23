import * as Icons from "lucide-react";
import { BlurText } from "./BlurText";
import { PROCESS_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type IconName = keyof typeof Icons;

export function Process() {
  return (
    <section
      className="relative py-16 md:py-24 px-[var(--gutter)]"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, hsl(250 28% 5%) 50%, transparent 100%)",
      }}
    >
      <div className="max-w-[var(--max)] mx-auto">
        {/* Header */}
        <div className="mb-10 md:mb-14 max-w-[60ch]">
          <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
            <span className="size-1.5 rounded-full bg-violet animate-pulse" />
            <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
              Como começamos
            </span>
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,4.8vw,56px)] leading-[1.12] tracking-[-0.01em] pb-[0.1em]">
            <BlurText
              text="Do diagnóstico"
              as="span"
              className="block"
            />
            <BlurText
              text="à operação ativa, em 4 passos."
              as="span"
              className="block grad-text"
              delay={0.2}
            />
          </h2>
        </div>

        {/* Connector line desktop */}
        <div className="relative">
          <div className="hidden lg:block absolute left-0 right-0 top-7 h-px bg-gradient-to-r from-violet via-violet-deep to-gold opacity-50" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => {
              const Icon = Icons[step.icon as IconName] as React.ComponentType<{
                className?: string;
              }>;
              const toneClass = step.tone === "gold" ? "tone-gold" : "tone-violet";
              return (
                <article
                  key={step.n}
                  className="glass glow-card rounded-2xl p-6 md:p-7 relative"
                >
                  {/* Number marker on top of line */}
                  <div className="lg:absolute lg:-top-7 lg:left-6">
                    <div
                      className={cn(
                        "rounded-xl size-14 flex items-center justify-center font-display font-bold text-[18px]",
                        toneClass
                      )}
                    >
                      {step.n}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="lg:mt-10">
                    <div className="flex items-center gap-2 mb-3">
                      {Icon && (
                        <Icon
                          className={cn(
                            "size-4",
                            step.tone === "gold" ? "text-gold" : "text-violet"
                          )}
                        />
                      )}
                      <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.18em] text-foreground/55">
                        {step.deadline}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-xl md:text-2xl leading-tight tracking-tight mb-3">
                      {step.title}
                    </h3>

                    <p className="text-[14px] text-foreground/70 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Inline terminal */}
        <div className="mt-12 md:mt-16 max-w-2xl mx-auto">
          <div className="rounded-xl bg-[hsl(250_30%_3%)] border border-violet/20 p-5 font-mono text-[13px]">
            <div className="text-violet">$ vinicius-pinheiro --start</div>
            <div className="text-foreground/65 mt-2 leading-relaxed">
              Auditoria em 48h · Conta operacional na semana 1 · Relatório semanal por WhatsApp
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
