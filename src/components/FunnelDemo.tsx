import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Rocket, Search, MoreVertical, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FUNNEL_DEMO, BRAND } from "@/lib/constants";

export function FunnelDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15, margin: "0px 0px -10% 0px" });

  return (
    <section
      id="metodo"
      ref={sectionRef}
      className="relative py-16 md:py-24 px-[var(--gutter)]"
    >
      <div className="max-w-[var(--max)] mx-auto">
        <div className="grid gap-10 lg:gap-16 lg:grid-cols-[1fr_1.1fr] items-center">
          {/* Esquerda: copy */}
          <div>
            <div className="chip-glow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-5">
              <span className="size-1.5 rounded-full bg-gold" />
              <span className="font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-[.22em]">
                Método
              </span>
            </div>

            <h2 className="font-display font-semibold text-[clamp(28px,4.5vw,52px)] leading-[1.12] tracking-[-0.015em] pb-[0.1em]">
              {FUNNEL_DEMO.HEADLINE}
            </h2>

            <p className="mt-5 text-foreground/72 text-[15px] md:text-base max-w-[52ch] leading-relaxed">
              {FUNNEL_DEMO.BODY}
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {FUNNEL_DEMO.BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15px]">
                  <span className="mt-1.5 size-1.5 rounded-full bg-gold shrink-0" />
                  <span className="text-foreground/85">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button variant="hero" asChild>
                <a href={BRAND.WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <Rocket className="rocket-icon mr-2 size-4" />
                  Quero que isso aconteça
                </a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-[#0B141A] rounded-2xl border border-cream/[0.08] overflow-hidden shadow-[0_25px_70px_-20px_rgba(0,0,0,0.85)]">
              {/* Header WhatsApp */}
              <div className="flex items-center justify-between px-4 py-3.5 bg-[#202C33]">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-full bg-[#00A884] flex items-center justify-center shrink-0">
                    <MessageCircle className="size-5 text-white" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-[14px] leading-tight text-white">
                      Seu negócio
                    </div>
                    <div className="text-[11px] text-white/55 mt-0.5">
                      WhatsApp Business
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/65">
                  <Search className="size-[18px]" strokeWidth={2.2} />
                  <MoreVertical className="size-[18px]" strokeWidth={2.2} />
                </div>
              </div>

              {/* Contador "Mensagens não lidas" */}
              <motion.div
                className="px-4 py-2.5 bg-[#111B21] border-b border-white/[0.04] flex items-center justify-between"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <span className="text-[12px] text-white/55 font-medium">
                  Não lidas
                </span>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    className="size-1.5 rounded-full bg-[#00A884]"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                  <span className="text-[11px] font-semibold text-[#00A884]">
                    {FUNNEL_DEMO.LEADS.reduce((acc, l) => acc + l.unread, 0)} mensagens
                  </span>
                </div>
              </motion.div>

              {/* Lista de conversas */}
              <div className="bg-[#0B141A]">
                {FUNNEL_DEMO.LEADS.map((lead, i) => (
                  <motion.div
                    key={lead.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + i * 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors cursor-default border-b border-white/[0.03] last:border-0"
                  >
                    {/* Avatar */}
                    <div
                      className="size-12 rounded-full flex items-center justify-center font-display font-semibold text-[18px] text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: lead.color }}
                    >
                      {lead.initial}
                    </div>

                    {/* Conteúdo */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[15px] font-medium text-white truncate">
                          {lead.name}
                        </span>
                        <span className="text-[11px] text-[#00A884] font-medium shrink-0">
                          {lead.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] text-white/55 truncate font-medium">
                          {lead.preview}
                        </p>
                        {lead.unread > 0 && (
                          <motion.div
                            className="shrink-0 min-w-[20px] h-5 px-1.5 rounded-full bg-[#00A884] flex items-center justify-center"
                            initial={{ scale: 0 }}
                            animate={inView ? { scale: 1 } : { scale: 1 }}
                            transition={{
                              duration: 0.4,
                              delay: 0.7 + i * 0.2,
                              ease: [0.34, 1.56, 0.64, 1],
                            }}
                          >
                            <span className="text-[11px] font-bold text-white leading-none">
                              {lead.unread}
                            </span>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer com indicador */}
              <motion.div
                className="px-4 py-3 bg-[#202C33] flex items-center justify-between border-t border-white/[0.04]"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + FUNNEL_DEMO.LEADS.length * 0.2 + 0.3 }}
              >
                <div className="flex items-center gap-2 text-white/55">
                  <div className="flex items-center gap-0.5">
                    <motion.span
                      className="size-1.5 rounded-full bg-[#00A884]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    />
                    <motion.span
                      className="size-1.5 rounded-full bg-[#00A884]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.span
                      className="size-1.5 rounded-full bg-[#00A884]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                  <span className="text-[11px] font-medium">
                    Chegando mais...
                  </span>
                </div>
                <span className="text-[10px] text-white/40 uppercase tracking-[.12em] font-medium">
                  Exemplo
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
