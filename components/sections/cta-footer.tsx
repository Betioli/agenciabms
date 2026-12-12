import {connection} from "next/server";
import {ShaderBackground} from "@/components/ui/shader-background";
import {CtaFooterContent} from "@/components/sections/cta-footer-content";

export default async function CtaFooter() {
  // Mesmo padrão do footer anterior: ano calculado no request.
  // O <Suspense> fica no app/page.tsx.
  await connection();
  const currentYear = new Date().getFullYear();

  return (
    <section id="contato" className="relative flex min-h-screen flex-col overflow-hidden bg-black">
      {/* Fundo: shader WebGL (atrás de tudo) */}
      <ShaderBackground />

      {/* Fade no topo: transição suave com a seção FAQ (termina em #101319) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 z-[1] h-32 w-full"
        style={{
          backgroundImage: "linear-gradient(to bottom, #101319, transparent)",
        }}
      />

      <CtaFooterContent year={currentYear} />
    </section>
  );
}
