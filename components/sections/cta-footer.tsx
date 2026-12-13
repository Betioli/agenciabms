import {connection} from "next/server";
import {FogBackground} from "@/components/ui/fog-background";
import {CpuDecoration} from "@/components/ui/cpu-decoration";
import {WhatsappIcon} from "@/components/ui/whatsapp-icon";
import {WHATSAPP_URL} from "@/lib/constants";

const navigationLinks = [
  {label: "Portfólio", href: "#portfolio"},
  {label: "Jornada", href: "#jornada"},
  {label: "Serviços", href: "#servicos"},
  {label: "Sobre", href: "#sobre"},
  {label: "FAQ", href: "#faq"},
];

const FAMILJEN_FOOTER_STYLE = {
  fontFamily: "var(--font-familjen)",
  fontSize: "14px",
  fontWeight: 700,
  letterSpacing: "-0.27px",
  color: "#d8d8d8",
};

export default async function CtaFooter() {
  await connection();
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contato"
      className="relative isolate min-h-[70vh] overflow-hidden bg-black px-4 py-24 md:px-[60px] md:py-32">
      <FogBackground />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-[2/1] w-[640px] max-w-[85vw] -translate-x-1/2 -translate-y-1/2">
        <CpuDecoration opacity={0.2} />
      </div>

      <div className="relative z-10 mx-auto w-full">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-12">
          <div>
            <span className="block uppercase" style={FAMILJEN_FOOTER_STYLE}>
              Fale com a BMS
            </span>
            <h2
              className="mt-4 text-[48px] font-bold sm:text-[60px] md:text-[72px]"
              style={{
                fontFamily: "var(--font-familjen)",
                lineHeight: "66px",
                letterSpacing: "-4.32px",
                color: "#d8d8d8",
              }}>
              Fazer com que
              <br />
              seus clientes te achem.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-10 md:items-end">
            <div className="flex flex-col items-start gap-6 md:items-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 uppercase transition-colors duration-200 hover:border-white/70"
                style={FAMILJEN_FOOTER_STYLE}>
                Falar no WhatsApp
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 uppercase transition-colors duration-200 hover:border-white/70"
                style={FAMILJEN_FOOTER_STYLE}>
                Ver portfólio
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            <footer className="w-full">
              <div className="flex flex-col items-start gap-6 md:items-end">
                <div className="flex flex-col gap-2 md:items-end">
                  <p style={FAMILJEN_FOOTER_STYLE}>
                    © {currentYear} BMS — Betioli Solutions Marketing. Todos os direitos reservados.
                  </p>
                  <p style={FAMILJEN_FOOTER_STYLE}>Sites, Google Meu Negócio e tráfego pago para negócios locais.</p>
                </div>

                <nav aria-label="Navegação do rodapé" className="w-full md:w-auto">
                  <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end md:gap-x-8">
                    {navigationLinks.map(({label, href}) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="uppercase transition-colors duration-200 hover:text-white/88 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A8CA9]"
                          style={FAMILJEN_FOOTER_STYLE}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="flex items-center gap-6">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex size-11 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A8CA9]"
                    style={FAMILJEN_FOOTER_STYLE}>
                    <WhatsappIcon aria-hidden="true" size={18} />
                  </a>
                  <a
                    href="https://instagram.com/bms_trafego"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-11 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A8CA9]"
                    style={FAMILJEN_FOOTER_STYLE}>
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
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
