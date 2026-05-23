import { useEffect } from "react";
import { Rocket } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BlurText } from "./BlurText";
import { FAQ_ITEMS, BRAND } from "@/lib/constants";

export function Faq() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <section
      id="faq"
      className="relative py-16 md:py-24 px-[var(--gutter)]"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] items-start">
          {/* Left sticky */}
          <div className="md:sticky md:top-28">
            <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
              <span className="size-1.5 rounded-full bg-violet animate-pulse" />
              <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
                Dúvidas frequentes
              </span>
            </div>

            <h2 className="font-display font-semibold text-[clamp(28px,4.5vw,48px)] leading-[1.15] tracking-[-0.01em] max-w-[16ch] pb-[0.1em]">
              <BlurText text="Tudo que costumam" as="span" className="block" />
              <BlurText
                text="me perguntar."
                as="span"
                className="block grad-text"
                delay={0.2}
              />
            </h2>

            <p className="mt-5 text-foreground/70 text-[15px] leading-relaxed max-w-[40ch]">
              Não achou sua dúvida? Me chama no WhatsApp, respondo eu mesmo em até 24h úteis.
            </p>

            <div className="mt-7">
              <Button variant="heroGlass" asChild>
                <a
                  href={BRAND.WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Rocket className="rocket-icon mr-2 size-4" />
                  Falar comigo
                </a>
              </Button>
            </div>
          </div>

          {/* Right - Accordion */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`item-${i}`}
                >
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
