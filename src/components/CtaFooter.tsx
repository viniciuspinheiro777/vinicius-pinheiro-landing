import { Check, Rocket, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurText } from "./BlurText";
import { CTA_FINAL, BRAND, FOOTER } from "@/lib/constants";

export function CtaFooter() {
  return (
    <>
      <section className="relative pt-16 md:pt-24 pb-12 md:pb-16 px-[var(--gutter)] overflow-hidden">
        {/* background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, hsl(262 70% 22% / 0.5) 0%, transparent 70%)",
            }}
          />
          <div
            className="aurora-spot"
            style={{
              background: "radial-gradient(circle, hsl(38 55% 62% / 0.2) 0%, transparent 70%)",
              width: "55vw",
              height: "55vw",
              maxWidth: "700px",
              maxHeight: "700px",
              top: "5%",
              left: "10%",
              animation: "aurora-1 32s ease-in-out infinite",
            }}
          />
          <div
            className="aurora-spot"
            style={{
              background: "radial-gradient(circle, hsl(34 45% 38% / 0.22) 0%, transparent 70%)",
              width: "45vw",
              height: "45vw",
              maxWidth: "600px",
              maxHeight: "600px",
              bottom: "10%",
              right: "8%",
              animation: "aurora-2 38s ease-in-out infinite",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[var(--max)] mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7"
            style={{
              background: "hsl(148 60% 48% / 0.14)",
              boxShadow:
                "inset 0 0 0 1.5px hsl(148 60% 48% / 0.55), 0 0 24px -6px hsl(148 60% 48% / 0.35)",
            }}
          >
            <span className="size-1.5 rounded-full bg-green animate-pulse" />
            <span className="font-mono text-[11px] md:text-[12px] font-semibold uppercase tracking-[.22em] text-green">
              {CTA_FINAL.BADGE}
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-semibold text-[clamp(32px,6vw,80px)] leading-[1.12] tracking-[-0.02em] mx-auto max-w-[22ch] pb-[0.1em]">
            <BlurText
              text={CTA_FINAL.HEADLINE_L1}
              as="span"
              className="block"
            />
            <BlurText
              text={CTA_FINAL.HEADLINE_L2}
              as="span"
              className="block grad-text"
              delay={0.2}
            />
          </h2>

          {/* Sub */}
          <p className="mt-6 text-foreground/80 text-[15px] md:text-[18px] max-w-[56ch] mx-auto leading-relaxed">
            {CTA_FINAL.SUB}
          </p>

          {/* Inclusions */}
          <div className="mt-10 md:mt-12 grid sm:grid-cols-2 gap-3 md:gap-4 max-w-xl mx-auto text-left">
            {CTA_FINAL.INCLUSIONS.map((inc) => (
              <div key={inc} className="flex items-start gap-2.5">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-green/15">
                  <Check className="size-3 text-green" />
                </span>
                <span className="text-[14px] md:text-[15px] text-foreground/80">
                  {inc}
                </span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-10 md:mt-12 flex gap-3 flex-wrap justify-center">
            <Button variant="hero" asChild>
              <a
                href={BRAND.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Rocket className="rocket-icon mr-2 size-4" />
                Fale comigo
              </a>
            </Button>
            <Button variant="heroGlass" asChild>
              <a href="#metodo">Conheça o trabalho</a>
            </Button>
          </div>

          {/* Guarantee */}
          <div className="mt-8 inline-flex items-center gap-2 text-[13px] md:text-[14px] text-foreground/65">
            <ShieldCheck className="size-4 text-green" />
            {CTA_FINAL.GUARANTEE}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-violet/15 py-10 px-[var(--gutter)]">
        <div className="max-w-[var(--max)] mx-auto flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 justify-between">
          {/* Brand col */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND.LOGO_PATH}
                alt={BRAND.COMPANY_NAME}
                className="size-9 rounded-full object-cover object-[center_25%] ring-1 ring-violet/40"
              />
              <span className="font-display font-bold text-[13px] tracking-[0.04em] uppercase pr-[0.05em]">
                {BRAND.PRODUCT_NAME}
              </span>
            </div>
            <div className="flex flex-col items-center md:items-start gap-1 mt-1">
              <a
                href={BRAND.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-foreground/75 hover:text-foreground transition-colors"
              >
                WhatsApp · {BRAND.WHATSAPP_DISPLAY}
              </a>
              <span className="font-mono text-[11px] text-foreground/55">
                {BRAND.CITY}
              </span>
            </div>
            <a
              href="https://www.credential.net/d45a2842-26b6-4454-84fe-c7aa164a4776"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 text-foreground/60 hover:text-foreground transition-colors"
            >
              <img
                src="/brands/googleads-certified.png"
                alt="Google Ads Certified"
                className="size-6 object-contain"
              />
              <span className="font-mono text-[10px] uppercase tracking-[.16em]">
                Google Ads · Certificado
              </span>
            </a>
          </div>

          {/* Links */}
          <div className="flex items-center flex-wrap gap-x-6 gap-y-2 justify-center">
            {FOOTER.LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[13px] text-foreground/70 hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-[var(--max)] mx-auto mt-8 pt-6 border-t border-violet/10 text-center">
          <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[.16em] text-foreground/45">
            {FOOTER.COPYRIGHT}
          </p>
        </div>
      </footer>
    </>
  );
}
