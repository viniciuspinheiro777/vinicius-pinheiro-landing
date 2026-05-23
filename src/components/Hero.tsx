import { Play, Rocket, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurText } from "./BlurText";
import { BRAND, HERO, PARTNERS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-background h-[100svh] min-h-[760px]"
      style={{ contain: "paint" }}
    >
      <div className="absolute inset-0 w-full overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 z-0">
          {/* radial wash */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(80% 60% at 50% 50%, hsl(38 20% 8% / 0.4) 0%, transparent 70%)"
            }}
          />

          {/* aurora spots */}
          <div
            className="aurora-spot"
            style={{
              background: "radial-gradient(circle, hsl(38 55% 62% / 0.25) 0%, transparent 70%)",
              width: "60vw",
              height: "60vw",
              maxWidth: "800px",
              maxHeight: "800px",
              top: "10%",
              left: "20%",
              animation: "aurora-1 28s ease-in-out infinite",
            }}
          />
          <div
            className="aurora-spot"
            style={{
              background: "radial-gradient(circle, hsl(34 45% 38% / 0.3) 0%, transparent 70%)",
              width: "50vw",
              height: "50vw",
              maxWidth: "700px",
              maxHeight: "700px",
              bottom: "10%",
              right: "15%",
              animation: "aurora-2 34s ease-in-out infinite",
            }}
          />
        </div>

        {/* vignette */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 60%, transparent 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        {/* fade bottom */}
        <div className="absolute bottom-0 inset-x-0 h-[30vh] z-[2] gradient-fade-b" />

        {/* Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-5 md:px-6 pt-24 md:pt-20 pb-32 md:pb-36">
          {/* Overtitle chip */}
          <div className="chip-glow rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 mb-4 md:mb-6">
            <span className="size-1.5 rounded-full bg-gold animate-pulse" />
            <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em] text-foreground/85">
              {HERO.OVERTITLE}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-semibold text-[clamp(34px,7.6vw,96px)] leading-[1.15] tracking-[-0.02em] mx-auto text-center max-w-[20ch] pb-[0.1em]">
            <BlurText text={HERO.HEADLINE_L1} as="span" className="block" />
            <BlurText
              text={HERO.HEADLINE_L2}
              as="span"
              className="block grad-text"
              delay={0.25}
            />
          </h1>

          {/* Sub */}
          <p className="mt-4 md:mt-6 font-body text-[14px] md:text-lg text-foreground/80 max-w-[42ch] md:max-w-[60ch] leading-relaxed">
            {HERO.SUB}
          </p>

          {/* CTAs */}
          <div className="mt-6 md:mt-9 flex gap-3 flex-wrap justify-center">
            <Button variant="hero" asChild>
              <a
                href={BRAND.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Rocket className="rocket-icon mr-2 size-4" />
                {HERO.CTA_PRIMARY}
              </a>
            </Button>
            <Button variant="heroGlass" asChild>
              <a href="#servicos">
                <Play className="mr-1.5 size-4 fill-current" />
                {HERO.CTA_SECONDARY}
              </a>
            </Button>
          </div>

          {/* Proof pills */}
          <div className="mt-5 md:mt-8 flex items-center gap-x-5 gap-y-2 flex-wrap justify-center text-[11px] md:text-[13px] font-medium text-foreground/65">
            {HERO.PROOFS.map((p) => (
              <span key={p} className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-green" />
                {p}
              </span>
            ))}
            {/* Google Ads certificate chip — mono treated */}
            <span className="flex items-center gap-1.5">
              <img
                src="/brands/googleads-certified.png"
                alt="Certificado Google Ads"
                className="size-4 object-contain"
              />
              Certificado Google Ads
            </span>
          </div>
        </div>

        {/* Partner marquee */}
        <div className="absolute z-10 inset-x-0 bottom-5 md:bottom-8 flex flex-col items-center gap-3 md:gap-5">
          <span className="chip-glow rounded-full px-4 py-1.5 text-[10px] md:text-[12px] font-mono font-semibold uppercase tracking-[.2em]">
            Compatível com
          </span>
          <div
            className="relative w-full overflow-hidden"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div
              className="flex items-center gap-x-10 md:gap-x-14 w-max"
              style={{ animation: "marquee 38s linear infinite" }}
            >
              {Array.from({ length: 6 })
                .flatMap(() => PARTNERS)
                .map((p, idx) => (
                  <div
                    key={`${p.name}-${idx}`}
                    className="group flex items-center gap-2.5 md:gap-3 text-foreground/65 hover:text-gold transition-colors cursor-default"
                  >
                    <span
                      aria-hidden
                      style={{
                        WebkitMaskImage: `url(${p.logoPath})`,
                        maskImage: `url(${p.logoPath})`,
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        background: "currentColor",
                        width: 22,
                        height: 22,
                        display: "inline-block",
                      }}
                    />
                    <span className="font-display font-medium text-[14px] md:text-[16px] whitespace-nowrap">
                      {p.name}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
