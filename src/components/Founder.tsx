import { ArrowUpRight, Quote, ShieldCheck } from "lucide-react";
import { BlurText } from "./BlurText";
import { FOUNDER } from "@/lib/constants";

export function Founder() {
  return (
    <section
      id="sobre"
      className="relative py-16 md:py-24 px-[var(--gutter)]"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <div className="grid gap-10 md:gap-16 lg:grid-cols-[0.85fr_1.15fr] items-start">
          {/* Left — Photo + ID card */}
          <div className="lg:sticky lg:top-28">
            <div className="conic-border rounded-3xl p-[2px] aspect-square max-w-[360px] mx-auto lg:mx-0 relative">
              <div className="rounded-3xl overflow-hidden bg-card relative h-full">
                <img
                  src={FOUNDER.PHOTO}
                  alt={FOUNDER.NAME}
                  className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
                />
                {/* Founder badge */}
                <div className="absolute top-4 right-4 chip-glow rounded-full px-3 py-1.5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[.18em]">
                  <span className="size-1.5 rounded-full bg-green animate-pulse" />
                  Disponível
                </div>
              </div>
            </div>

            <div className="mt-6 text-center lg:text-left max-w-[360px] mx-auto lg:mx-0">
              <h3 className="font-display font-semibold text-2xl tracking-tight">
                {FOUNDER.NAME}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[.18em] text-foreground/60 pr-[0.1em]">
                {FOUNDER.ROLE}
              </p>

              {/* Google Ads certificate badge — mono treatment */}
              <a
                href={FOUNDER.CERTIFICATE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-3 chip-glow rounded-xl px-4 py-3 hover:ring-1 hover:ring-violet/40 transition-all group"
              >
                <div className="size-12 rounded-lg bg-white flex items-center justify-center shrink-0 ring-1 ring-violet/20">
                  <img
                    src={FOUNDER.CERTIFICATE.image}
                    alt="Google Ads Certified"
                    className="size-10 object-contain"
                  />
                </div>
                <div className="text-left flex-1">
                  <div className="font-display font-semibold text-[13px] leading-tight">
                    {FOUNDER.CERTIFICATE.label}
                  </div>
                  <div className="font-mono text-[10px] text-foreground/55 mt-1 uppercase tracking-[.1em]">
                    {FOUNDER.CERTIFICATE.sublabel}
                  </div>
                  <div className="font-mono text-[10px] text-violet mt-1.5 uppercase tracking-[.1em] inline-flex items-center gap-1 group-hover:underline pr-[0.1em]">
                    Verificar certificado
                    <ArrowUpRight className="size-3" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right — Quote + credentials */}
          <div>
            <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
              <ShieldCheck className="size-3.5 text-green" />
              <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em] pr-[0.1em]">
                Por que confiar
              </span>
            </div>

            <h2 className="font-display font-semibold text-[clamp(28px,4.8vw,52px)] leading-[1.15] tracking-[-0.01em] max-w-[18ch] pb-[0.1em]">
              <BlurText
                text="Cabeça técnica."
                as="span"
                className="block"
              />
              <BlurText
                text="Contato direto."
                as="span"
                className="block grad-text"
                delay={0.2}
              />
            </h2>

            <blockquote className="mt-8 glass glow-card rounded-2xl p-7 md:p-9 relative">
              <div className="tone-gold rounded-xl size-12 flex items-center justify-center mb-5">
                <Quote className="size-5" />
              </div>
              <p className="font-display text-[18px] md:text-[22px] leading-snug tracking-tight text-foreground/90 italic">
                "{FOUNDER.QUOTE}"
              </p>
              <footer className="mt-6 font-mono text-[11px] uppercase tracking-[.18em] text-foreground/55 pr-[0.1em]">
                {FOUNDER.NAME} · {FOUNDER.ROLE}
              </footer>
            </blockquote>

            {/* Credentials */}
            <div className="mt-8 grid sm:grid-cols-3 gap-6">
              {FOUNDER.CREDENTIALS.map((c) => (
                <div
                  key={c.label}
                  className="pl-4 border-l-2 border-violet/50"
                >
                  <div className="font-display font-semibold text-[clamp(22px,2.4vw,30px)] leading-none tracking-tight">
                    <span className="grad-text">{c.value}</span>
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[.16em] text-foreground/60 leading-snug pr-[0.1em]">
                    {c.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
