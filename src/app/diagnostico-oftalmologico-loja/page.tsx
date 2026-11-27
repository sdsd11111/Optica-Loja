import type { Metadata } from "next";
import { DiagnosticoOftalmologicoPageView } from "@/components/DiagnosticoOftalmologicoPageView";

export const metadata: Metadata = {
  title: "Diagnóstico Oftalmológico en Loja | Pentacam HR, OCT y Campimetría",
  description:
    "Centro de diagnóstico oftalmológico de alta resolución en Loja. Tomografía corneal Pentacam HR 3D, OCT de retina y glaucoma, campimetría computarizada y biometría. Atención a pacientes y médicos remitentes en calle 10 de Agosto.",
  alternates: {
    canonical: "/diagnostico-oftalmologico-loja",
  },
  openGraph: {
    title: "Diagnóstico Oftalmológico en Loja | Pentacam HR, OCT y Campimetría",
    description:
      "Aparatología médica de tercer nivel en Loja: Pentacam HR, Tomografía OCT, Campimetría Humphrey y Retinografía Digital para detección precoz de glaucoma, queratocono y maculopatías.",
    url: "/diagnostico-oftalmologico-loja",
    type: "website",
    images: [
      {
        url: "/images/Home/servicio-oftalmologico.jpg",
        width: 1200,
        height: 630,
        alt: "Centro de Diagnóstico Oftalmológico Óptica Loja",
      },
    ],
  },
};

export default function DiagnosticoOftalmologicoPage() {
  return <DiagnosticoOftalmologicoPageView />;
}
