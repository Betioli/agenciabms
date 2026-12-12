"use client";

import {useState} from "react";
import {motion, AnimatePresence, useReducedMotion} from "framer-motion";
import {HoverSlider, HoverSliderImage, HoverSliderImageWrap, TextStaggerHover} from "@/components/ui/hover-slider";
import {ScrambleLinkButton} from "@/components/ui/scramble-link-button";
import {CursorLanternBeam} from "@/components/ui/light-beam";
import {ServicesTelemetryBackground, SERVICE_KEYS} from "@/components/ui/services-telemetry-background";
import {WHATSAPP_URL} from "@/lib/constants";

/* ── Dados dos slides ────────────────────────────────────────────────── */
const SLIDES = [
  {
    id: "slide-1",
    title: "Google Meu Negócio",
    description:
      "Seu negócio aparece quando alguém busca o que você vende perto daqui. Sem anúncio, sem custo por clique.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/8c/8c0f960426250d158fbd13dcb4c244268f0847b8b3f2ae7788a62b9bcf6b7b02.jpg",
  },
  {
    id: "slide-2",
    title: "Site/Landing Page ",
    description:
      "Uma página que trabalha por você enquanto você dorme. Domínio, hospedagem e integração inclusos no primeiro ano.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/93/9309cec6a1caedbe56f26432bc56830785f7f06089f66190cfebcbe65e92789b.jpg",
  },
  {
    id: "slide-3",
    title: "Tráfego Pago",
    description:
      "Campanhas no Google ou Instagram gerenciadas do início ao fim. Você define a verba, eu entrego o resultado.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/e5/e53e3c7473052546682df15ee99f20ccf6b5413039fc6cafa1b23717237091d0.jpg",
  },
  {
    id: "slide-4",
    title: "Rastreamento (GTM + GA4)",
    description:
      "Você sabe quantas pessoas entraram no seu site essa semana? Se não, seu site está funcionando no escuro.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/48/4875e9daf51a4045c9f1e1f3e58885d32b7f28e04a5c1471c86c135f0b1c8cd2.jpg",
  },
];

/* ── Componente ──────────────────────────────────────────────────────── */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="servicos"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#181A20] py-14 text-white md:py-24"
      style={{
        backgroundImage: "radial-gradient(ellipse 90% 70% at 50% 10%, #262932 0%, #1B1D24 55%, #121419 100%)",
      }}
      aria-label="Serviços da BMS">
      {/* Textura matte sutil (estilo papel/metal fosco da referência Pinterest) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Placa elevada central inspirada na referência Pinterest (sem lâmpada/marca) */}
      <div className="relative z-10 mx-auto max-w-8xl px-4">
        <div
          className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#21242C]/85 px-6 py-12 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.7)] backdrop-blur-sm md:px-12 md:py-16"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0.22) 100%)",
          }}>
          {/* Telemetria em modo dark calibrada para o fundo grafite */}
          <ServicesTelemetryBackground activeService={SERVICE_KEYS[activeIndex]} tone="dark" />

          <div className="relative z-10">
            {/* ── Cabeçalho ─────────────────────────────────────────── */}
            <div className="mb-10 flex flex-col gap-2">
              <h2 className="text-2xl font-bold uppercase md:text-2xl" style={{fontFamily: "var(--font-heading)"}}>
                <span className="text-white/50">{"</>"}</span> <span className="text-bms-red">Nossos Serviços</span>
              </h2>
              <p
                className="max-w-xl text-base text-white/65"
                style={{fontFamily: "var(--font-body)", fontSize: "12px"}}>
                Escolha por onde começar. Nós cuidamos do resto.
              </p>
            </div>

            {/* ── Layout Mobile ──────────────────────────────────────── */}
            <div className="md:hidden">
              <div className="mb-6 h-48 w-full overflow-hidden rounded-xl border border-white/10">
                <img
                  src={SLIDES[activeIndex].imageUrl}
                  alt={SLIDES[activeIndex].title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-1">
                {SLIDES.map((slide, index) => (
                  <div
                    key={slide.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                    aria-pressed={activeIndex === index}
                    className="cursor-pointer select-none py-2">
                    <p
                      className={[
                        "text-2xl font-bold uppercase tracking-tighter text-white transition-opacity duration-200",
                        activeIndex === index ? "opacity-100" : "opacity-30",
                      ].join(" ")}
                      style={{fontFamily: "var(--font-heading)"}}>
                      {slide.title}
                    </p>
                    {activeIndex === index && (
                      <p className="mt-1 text-sm text-white/75" style={{fontFamily: "var(--font-body)"}}>
                        {slide.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Layout Desktop ─────────────────────────────────────── */}
            {shouldReduce ? (
              <div className="hidden md:flex md:items-start">
                <div className="flex min-h-[480px] flex-1 flex-col justify-between md:ml-20">
                  <div className="flex flex-col gap-6">
                    {SLIDES.map((slide, index) => (
                      <div key={slide.id} onMouseEnter={() => setActiveIndex(index)} className="cursor-pointer">
                        <p
                          className={[
                            "text-3xl font-bold uppercase tracking-tighter text-white transition-opacity duration-150 md:text-4xl",
                            activeIndex === index ? "opacity-100" : "opacity-30",
                          ].join(" ")}
                          style={{fontFamily: "var(--font-heading)"}}>
                          {slide.title}
                        </p>
                        {activeIndex === index && (
                          <p className="mt-2 max-w-xs text-sm text-white/75" style={{fontFamily: "var(--font-body)"}}>
                            {slide.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end">
                    <p className="text-sm text-white/70" style={{fontFamily: "var(--font-body)"}}>
                      Qual desses faz sentido para o seu negócio?
                    </p>
                    <CursorLanternBeam />
                    <ScrambleLinkButton
                      btnText="Me chama no WhatsApp"
                      href={WHATSAPP_URL}
                      linkProps={{target: "_blank", rel: "noopener noreferrer"}}
                      hoverColor="#FFFFFF"
                      showArrow
                      className="chanfro min-h-[44px] w-full justify-center bg-[#FD0002] px-6 py-3 font-normal uppercase text-white transition-colors hover:bg-[#B30715] hover:!text-white sm:w-auto"
                      data-track="whatsapp_click"
                      data-location="services"
                    />
                  </div>
                </div>

                <div className="h-96 w-72 shrink-0 md:mr-20 md:h-[480px] lg:w-96">
                  <div className="h-full overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                    <img
                      src={SLIDES[activeIndex].imageUrl}
                      alt={`Serviço: ${SLIDES[activeIndex].title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <HoverSlider className="hidden md:flex md:items-start">
                <div className="flex min-h-[480px] flex-1 flex-col justify-between md:ml-20">
                  <div className="flex flex-col gap-6">
                    {SLIDES.map((slide, index) => (
                      <div key={slide.id} onMouseEnter={() => setActiveIndex(index)} className="cursor-pointer">
                        <TextStaggerHover
                          index={index}
                          text={slide.title}
                          className="text-3xl font-bold uppercase tracking-tighter text-white md:text-4xl"
                          style={{fontFamily: "var(--font-heading)"}}
                        />

                        <AnimatePresence initial={false}>
                          {activeIndex === index && (
                            <motion.p
                              key={`desc-${slide.id}`}
                              initial={{opacity: 0, height: 0}}
                              animate={{opacity: 1, height: "auto"}}
                              exit={{opacity: 0, height: 0}}
                              transition={{duration: 0.3, ease: "easeOut"}}
                              className="mt-2 max-w-xs overflow-hidden text-sm text-white/75"
                              style={{fontFamily: "var(--font-body)"}}>
                              {slide.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end">
                    <p className="text-sm text-white/70" style={{fontFamily: "var(--font-body)"}}>
                      Qual desses faz sentido para o seu negócio?
                    </p>
                    <CursorLanternBeam />
                    <ScrambleLinkButton
                      btnText="Me chama no WhatsApp"
                      href={WHATSAPP_URL}
                      linkProps={{target: "_blank", rel: "noopener noreferrer"}}
                      hoverColor="#FFFFFF"
                      showArrow
                      className="chanfro min-h-[44px] w-full justify-center bg-[#FD0002] px-6 py-3 font-normal uppercase text-white transition-colors hover:bg-[#B30715] hover:!text-white sm:w-auto"
                      data-track="whatsapp_click"
                      data-location="services"
                    />
                  </div>
                </div>

                <div className="h-96 w-72 shrink-0 md:mr-20 md:h-[480px] lg:w-96">
                  <HoverSliderImageWrap className="h-full overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                    {SLIDES.map((slide, index) => (
                      <div key={slide.id}>
                        <HoverSliderImage
                          index={index}
                          imageUrl={slide.imageUrl}
                          src={slide.imageUrl}
                          alt={`Serviço: ${slide.title}`}
                          className="size-full object-cover"
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                    ))}
                  </HoverSliderImageWrap>
                </div>
              </HoverSlider>
            )}

            {/* ── CTA Mobile ────────────────────────────────────────── */}
            <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-end md:hidden">
              <p className="text-sm text-white/70" style={{fontFamily: "var(--font-body)"}}>
                Qual desses faz sentido para o seu negócio?
              </p>
              <CursorLanternBeam />
              <ScrambleLinkButton
                btnText="Me chama no WhatsApp"
                href={WHATSAPP_URL}
                linkProps={{target: "_blank", rel: "noopener noreferrer"}}
                hoverColor="#FFFFFF"
                showArrow
                className="chanfro min-h-[44px] w-full justify-center bg-[#FD0002] px-6 py-3 font-normal text-white transition-colors hover:bg-[#B30715] hover:!text-white sm:w-auto"
                data-track="whatsapp_click"
                data-location="services"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
