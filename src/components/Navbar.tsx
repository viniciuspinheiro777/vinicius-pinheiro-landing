import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND, NAV_ITEMS, HERO } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          top: scrolled ? 8 : 16,
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[min(1200px,calc(100vw-16px))]"
      >
        <div className="glass glow-card rounded-full px-3 py-2.5 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 pl-2 pr-3 py-1 rounded-full"
          >
            <img
              src={BRAND.LOGO_PATH}
              alt={BRAND.COMPANY_NAME}
              className="size-10 rounded-full object-cover object-[center_25%] ring-1 ring-violet/40"
            />
            <span className="font-display font-bold text-[13px] md:text-[14px] tracking-[0.04em] uppercase pr-[0.05em]">
              {BRAND.PRODUCT_NAME}
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-[13px] text-foreground/75 hover:text-foreground transition-colors rounded-full"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile burger */}
          <div className="flex items-center gap-2">
            <Button variant="heroSolid" asChild className="hidden sm:inline-flex">
              <a href={BRAND.WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Rocket className="rocket-icon mr-1.5 size-3.5" />
                {HERO.NAVBAR_CTA}
              </a>
            </Button>
            <button
              onClick={() => setOpen(true)}
              className="md:hidden size-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-foreground"
              aria-label="Abrir menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] md:hidden bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.LOGO_PATH}
                  alt={BRAND.COMPANY_NAME}
                  className="size-10 rounded-full object-cover object-[center_25%] ring-1 ring-violet/40"
                />
                <span className="font-display font-bold text-[13px] md:text-[14px] tracking-[0.04em] uppercase pr-[0.05em]">
                  {BRAND.PRODUCT_NAME}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="size-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-foreground"
                aria-label="Fechar menu"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col gap-1 mt-12">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-4 text-2xl font-display font-medium text-foreground/85 hover:text-foreground border-b border-violet/10"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <Button variant="hero" asChild className="w-full">
              <a
                href={BRAND.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <Rocket className="rocket-icon mr-2 size-4" />
                {HERO.NAVBAR_CTA}
              </a>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
