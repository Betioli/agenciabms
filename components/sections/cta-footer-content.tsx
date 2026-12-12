"use client";

import {motion, useReducedMotion, type MotionProps} from "framer-motion";
import {ScrambleLinkButton} from "@/components/ui/scramble-link-button";
import {WhatsappIcon} from "@/components/ui/whatsapp-icon";
import {WHATSAPP_URL} from "@/lib/constants";

const INSTAGRAM_URL = "https://instagram.com/bms_trafego";

const navigationLinks = [
  {label: "Portfólio", href: "#portfolio"},
  {label: "Jornada", href: "#jornada"},
  {label: "Serviços", href: "#servicos"},
  {label: "Sobre", href: "#sobre"},
  {label: "FAQ", href: "#faq"},
];

// Leve sombra para garantir contraste do texto sobre o shader.
const TEXT_SHADOW = "0 2px 24px rgba(0, 0, 0, 0.65)";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function CtaFooterContent({year}: {year: number}) {
  const shouldReduce = useReducedMotion();

  // Fade + translateY, 0.8s, ease-out. Com reduced-motion: visível desde o início.
  const reveal = (delay: number): MotionProps =>
    shouldReduce
      ? {}
      : {
          initial: {opacity: 0, y: 30},
          whileInView: {opacity: 1, y: 0},
          viewport: {once: true, amount: 0.3},
          transition: {duration: 0.8, ease: "easeOut", delay},
        };

  return (
    <div className="pointer-events-none relative z-10 flex flex-1 flex-col px-4">
      {/* ── CTA ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center pt-28 text-center md:pt-32">
        <motion.h2
          className="max-w-4xl text-balance text-4xl font-semibold leading-tight text-white md:text-6xl"
          style={{
            fontFamily: "var(--font-familjen)",
            textShadow: TEXT_SHADOW,
          }}
          {...reveal(0.2)}>
          Seu cliente está procurando agora. Vamos fazer ele te{" "}
          <span style={{fontFamily: "var(--font-bespoke)", color: "#FD0002"}}>achar?</span>
        </motion.h2>

        <motion.p
          className="mt-6 max-w-xl text-base text-white/70 md:text-lg"
          style={{
            fontFamily: "var(--font-chillax)",
            textShadow: TEXT_SHADOW,
          }}
          {...reveal(0.4)}>
          Me chama no WhatsApp e eu te explico como funciona para o seu tipo de negócio.
        </motion.p>

        {/* text-white no wrapper: o botão usa text-inherit */}
        <motion.div className="mt-10 text-white" {...reveal(0.6)}>
          <ScrambleLinkButton
            btnText="Falar com a BMS"
            href={WHATSAPP_URL}
            hoverColor="#FFFFFF"
            showArrow
            className="chanfro pointer-events-auto min-h-12 bg-[#FD0002] px-8 py-3 hover:bg-[#B30715] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
            data-track="whatsapp_click"
            data-location="cta"
          />
        </motion.div>
      </div>

      {/* ── Footer (sem section própria, sem fundo, sem borda) ──── */}
      <footer className="mt-24 pb-8 text-center md:mt-32 md:pb-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:gap-3">
          <p className="text-2xl font-bold text-[#474F61]" style={{fontFamily: "var(--font-familjen)"}}>
            BMS
          </p>

          <nav aria-label="Navegação do rodapé" className="w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 md:gap-x-8">
              {navigationLinks.map(({label, href}) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`pointer-events-auto inline-block rounded-sm py-2 text-sm font-medium text-[#7A8CA9] transition-colors duration-200 hover:text-white ${focusRing}`}
                    style={{fontFamily: "var(--font-chillax)"}}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-center gap-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`pointer-events-auto flex size-11 items-center justify-center rounded-full text-[#7A8CA9] transition-colors duration-200 hover:text-white ${focusRing}`}>
              <WhatsappIcon aria-hidden="true" size={18} />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`pointer-events-auto flex size-11 items-center justify-center rounded-full text-[#7A8CA9] transition-colors duration-200 hover:text-white ${focusRing}`}>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          <p className="text-xs text-[#7A8CA9]" style={{fontFamily: "var(--font-chillax)"}}>
            © {year} BMS — Betioli Solutions Marketing
          </p>
        </div>
      </footer>
    </div>
  );
}
