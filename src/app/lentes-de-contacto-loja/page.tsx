import type { Metadata } from "next";
import { LentesContactoView } from "@/components/LentesContactoView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Lentes de Contacto en Loja | Graduados, Tóricos y Queratocono",
  description:
    "Adaptación profesional de lentes de contacto en Loja: lentes blandos, tóricos para astigmatismo, multifocales, rígidos para queratocono y lentes de color.",
  path: "/lentes-de-contacto-loja",
});

export default function Page() {
  return <LentesContactoView />;
}
