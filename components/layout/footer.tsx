import {connection} from "next/server";
import {WHATSAPP_URL} from "@/lib/constants";
import {WhatsappIcon} from "@/components/ui/whatsapp-icon";

const navigationLinks = [
  {label: "Portfólio", href: "#portfolio"},
  {label: "Jornada", href: "#jornada"},
  {label: "Serviços", href: "#servicos"},
  {label: "Sobre", href: "#sobre"},
  {label: "FAQ", href: "#faq"},
];

export default async function Footer() {
  await connection();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-[#1E242D] bg-transparent px-4 py-12 text-center md:py-16">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 md:gap-2">
        <p className="font-heading text-2xl font-bold text-white/88">BMS</p>

        <nav aria-label="Navegação do rodapé" className="w-full">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-8">
            {navigationLinks.map(({label, href}) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-body text-sm font-medium text-white/55 transition-colors duration-200 hover:text-white/88 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A8CA9]">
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
            className="flex size-11 items-center justify-center rounded-full text-white/55 transition-colors duration-200 hover:text-white/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A8CA9]">
            <WhatsappIcon aria-hidden="true" size={18} />
          </a>
          <a
            href="https://instagram.com/bms_trafego"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex size-11 items-center justify-center rounded-full text-white/55 transition-colors duration-200 hover:text-white/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A8CA9]">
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

        <p className="font-body text-xs text-white/55">
          © {currentYear} BMS — Betioli Solutions Marketing. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
