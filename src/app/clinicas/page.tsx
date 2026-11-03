import type { Metadata } from "next";
import MetaPixel from "@/components/landing/MetaPixel";
import Grain from "@/components/Grain";
import ClinicasFaq from "@/components/landing/clinicas/Faq";
import LeadForm from "@/components/landing/clinicas/LeadForm";
import {
  ClinicasFooter,
  ClinicasGarantias,
  ClinicasDepoimentos,
  ClinicasHeader,
  ClinicasHero,
  ClinicasIncluso,
  ClinicasInvestimento,
  ClinicasPassos,
  ClinicasProblema,
  ClinicasWhatsAppFlutuante,
} from "@/components/landing/clinicas/Secoes";

// Landing das campanhas do Meta Ads para clínicas de estética.

const TITLE = "Sites para Clínicas de Estética | Slick";
const DESCRIPTION =
  "Site profissional para clínicas de estética, com procedimentos e agendamento pelo WhatsApp, no ar em 7 dias úteis, por R$ 947 com domínio do primeiro ano incluso.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/clinicas" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/clinicas",
    siteName: "Slick",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ClinicasLanding() {
  return (
    <>
      <Grain />
      <MetaPixel />
      <ClinicasHeader />
      <main>
        <ClinicasHero />
        <ClinicasProblema />
        <ClinicasDepoimentos />
        <ClinicasIncluso />
        <ClinicasInvestimento />
        <ClinicasPassos />
        <ClinicasGarantias />
        <ClinicasFaq />
        <LeadForm />
      </main>
      <ClinicasFooter />
      <ClinicasWhatsAppFlutuante />
    </>
  );
}
