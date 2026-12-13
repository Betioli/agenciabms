"use client";

import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {LampContainer} from "@/components/ui/lamp";

const questions = [
  {
    value: "item-1",
    question: "O que é tráfego pago e como funciona?",
    answer:
      "É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto.",
  },
  {
    value: "item-2",
    question: "Dá resultado mesmo para negócio pequeno?",
    answer:
      "Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação.",
  },
  {
    value: "item-3",
    question: "O que vocês entregam no final?",
    answer: "Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo.",
  },
  {
    value: "item-4",
    question: "Qual a diferença entre Google Ads e Instagram Ads?",
    answer:
      "Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar.",
  },
  {
    value: "item-5",
    question: "Precisa de contrato?",
    answer: "Sim, para proteger os dois lados. É simples, sem burocracia.",
  },
  {
    value: "item-6",
    question: "Quanto tempo leva para aparecer resultado?",
    answer:
      "Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia.",
  },
  {
    value: "item-7",
    question: "O que é verba de anúncio e quem paga?",
    answer:
      "É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão.",
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative isolate scroll-mt-24 overflow-hidden bg-transparent">
      {/* ── Suporte (Calha) + Cabo e Tomada ancorados exatamente na barra física de LED ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col items-center">
        {/* Cabo orgânico + Tomada fixada na borda superior da seção */}
        <svg
          width="160"
          height="118"
          viewBox="0 0 160 118"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible">
          {/* Placa da tomada fixada no topo */}
          <rect x="108" y="0" width="24" height="5" rx="1" fill="#D1D5DB" />
          {/* Plugue escuro encaixado na tomada */}
          <rect x="115" y="5" width="10" height="8" rx="1.5" fill="#121419" />
          {/* Fio descendo com a curva solta até o centro da calha da barra */}
          <path
            d="M 120 13 L 120 68 C 120 102, 96 102, 96 84 C 96 70, 80 70, 80 88 L 80 118"
            stroke="#121419"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Calha / Perfil metálico horizontal: largura exata da barra física (30rem / 480px), não do cone de luz */}
        <div className="relative h-[6px] w-[18rem] max-w-[82vw] rounded-t-[3px] border-x border-t border-white/15 bg-gradient-to-b from-[#252934] to-[#121419] shadow-[0_-4px_12px_rgba(0,0,0,0.6)] md:w-[30rem]">
          {/* Presilhas/tampas laterais que delimitam exatamente o fim da barra */}
          <span className="absolute -left-[2px] top-0 h-[8px] w-[4px] rounded-l-[2px] border-l border-t border-white/20 bg-[#1B1E26]" />
          <span className="absolute -right-[2px] top-0 h-[8px] w-[4px] rounded-r-[2px] border-r border-t border-white/20 bg-[#1B1E26]" />
        </div>
      </div>

      {/* LampContainer 100% original (mix-blend-screen funde o fundo preto da luz ao cinza sem recorte quadrado) */}
      <LampContainer className="z-10 bg-transparent">
        <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-[250px] md:px-8">
          <header className="text-center">
            <h2 className="font-accent uppercase text-2xl font-bold text-white/88 md:text-5xl">Perguntas frequentes</h2>
            <p className="mt-3 font-body text-base text-white/55">
              Dúvidas que todo dono de negócio tem antes de começar.
            </p>
          </header>

          <Accordion type="single" collapsible defaultValue="item-1" className="mt-8">
            {questions.map(({value, question, answer}, index) => (
              <AccordionItem
                key={value}
                value={value}
                className={`border-white/15 ${index === questions.length - 1 ? "border-b-0" : "border-b"}`}>
                <AccordionTrigger
                  className="font-body text-white/88 transition-colors duration-200 hover:text-white data-[state=open]:text-white/88 [&>svg]:text-white/55"
                  style={{fontSize: "15px", fontWeight: 400}}>
                  {question}
                </AccordionTrigger>
                <AccordionContent
                  className="pb-4 font-body text-sm text-white/55 md:text-base"
                  style={{fontSize: "12px", fontWeight: 300}}>
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </LampContainer>
    </section>
  );
}
