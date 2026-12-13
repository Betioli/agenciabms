import type {Metadata} from "next";
import localFont from "next/font/local";
import "./globals.css";

// Familjen Grotesk — local variable font
const familjenGrotesk = localFont({
  src: "../public/fonts/FamiljenGrotesk-Variable.woff2",
  variable: "--font-familjen",
  display: "swap",
  weight: "400 700",
});

// Chillax — Fontshare variable
const chillax = localFont({
  src: "../public/fonts/Chillax-Variable.woff2",
  variable: "--font-chillax",
  display: "swap",
  weight: "200 700",
});

// Bespoke Stencil — Fontshare variable
const bespokeStencil = localFont({
  src: "../public/fonts/BespokeStencil-Variable.woff2",
  variable: "--font-bespoke",
  display: "swap",
  weight: "300 800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agenciabms.vercel.app"),
  title: "BMS — Gestor de Tráfego em Jaboticabal, SP",
  description:
    "Gestor de tráfego pago especializado em negócios locais. Google Ads, Instagram Ads e criação de sites em Jaboticabal e região.",
  keywords: [
    "gestor de tráfego Jaboticabal",
    "Google Ads Jaboticabal",
    "agência de marketing digital Jaboticabal",
    "tráfego pago Jaboticabal SP",
    "criar site Jaboticabal",
    "anúncios para negócio local",
    "Google Meu Negócio Jaboticabal",
    "gestão de tráfego para pequenas empresas",
    "site profissional para negócio local",
    "aparecer no Google Jaboticabal",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BMS — Gestor de Tráfego em Jaboticabal, SP",
    description:
      "Gestor de tráfego pago especializado em negócios locais. Google Ads, Instagram Ads e criação de sites em Jaboticabal e região.",
    url: "https://agenciabms.vercel.app",
    siteName: "BMS",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BMS — Gestor de Tráfego em Jaboticabal, SP",
    description:
      "Gestor de tráfego pago especializado em negócios locais. Google Ads, Instagram Ads e criação de sites em Jaboticabal e região.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "BMS — Betioli Solutions Marketing",
  url: "https://agenciabms.vercel.app",
  telephone: "+5516981005730",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaboticabal",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: ["https://instagram.com/bms_trafego"],
  serviceArea: "Jaboticabal e região",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é tráfego pago e como funciona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto.",
      },
    },
    {
      "@type": "Question",
      name: "Dá resultado mesmo para negócio pequeno?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação.",
      },
    },
    {
      "@type": "Question",
      name: "O que vocês entregam no final?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo.",
      },
    },
    {
      "@type": "Question",
      name: "Qual a diferença entre Google Ads e Instagram Ads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar.",
      },
    },
    {
      "@type": "Question",
      name: "Precisa de contrato?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim, para proteger os dois lados. É simples, sem burocracia.",
      },
    },
    {
      "@type": "Question",
      name: "Quanto tempo leva para aparecer resultado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia.",
      },
    },
    {
      "@type": "Question",
      name: "O que é verba de anúncio e quem paga?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão.",
      },
    },
  ],
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${familjenGrotesk.variable} ${chillax.variable} ${bespokeStencil.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(localBusinessJsonLd)}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd)}} />
      </head>
      <body className="bg-[#0b0b0b] text-white/88 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
