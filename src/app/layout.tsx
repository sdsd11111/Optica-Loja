import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CitaWidget } from "@/components/CitaWidget";
import { CitaRapidaSection } from "@/components/CitaRapidaSection";
import { MobileActionBar } from "@/components/MobileActionBar";
import { HeroScrollCue } from "@/components/HeroScrollCue";
import { JsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlobalImageLightbox } from "@/components/GlobalImageLightbox";
import { LightboxProvider } from "@/components/LightboxModal";
import { orgSchema } from "@/lib/schema";
import { site } from "@/lib/site";

// Tipografía Sans Serif de élite: Geist para display/títulos/métricas e Inter para cuerpo
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Óptica Loja | Lentes ZEISS y salud visual en Loja", template: `%s | ${site.name}` },
  description:
    "Óptica y centro de diagnóstico visual en Loja: examen visual, lentes ZEISS, terapia visual para estrabismo y atención oftalmológica.",
  applicationName: site.name,
  authors: [{ name: "Fernando Lomas" }],
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/optica-favicon-completo.ico", sizes: "any" },
      { url: "/optica-favicon-completo.png", type: "image/png" },
    ],
    shortcut: "/optica-favicon-completo.ico",
    apple: "/optica-favicon-completo.png",
  },
  openGraph: {
    title: "Óptica Loja | Lentes ZEISS · Examen Visual · Diagnóstico Oftalmológico en Loja",
    description: "Centro óptico y oftalmológico en Loja, Ecuador. Examen visual completo, lentes alemanes ZEISS, terapia visual, diagnóstico oftalmológico y taller propio. ¡Lo mejor para tus ojos!",
    url: site.url,
    siteName: site.name,
    locale: "es_EC",
    type: "website",
    images: [
      {
        url: "/optica-og-whatsapp-zoom-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Óptica Loja - Lo mejor para tus ojos",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Óptica Loja | Lentes ZEISS · Examen Visual · Diagnóstico Oftalmológico en Loja",
    description: "Centro óptico y oftalmológico en Loja, Ecuador. Examen visual completo, lentes alemanes ZEISS, terapia visual, diagnóstico oftalmológico y taller propio. ¡Lo mejor para tus ojos!",
    images: [
      {
        url: "/optica-og-whatsapp-zoom-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Óptica Loja — Optometría y Centro Oftalmológico en Loja",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8fbfe",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/**
 * Script de arranque (se ejecuta antes de la hidratación de React).
 * Activa las animaciones de entrada en cuanto el documento está listo, sin
 * esperar a eventos de paint que en móvil/DevTools pueden tardar o no llegar.
 * El hero arranca con opacidad parcial, así nunca queda un hueco vacío.
 */
const bootScript = `
(function () {
  var doc = document;
  var root = doc.documentElement;
  var started = false;

  function boot() {
    if (started) return;
    started = true;
    root.classList.add("animations-ready");
    window.__opticaRevealReady = true;

    // Los [data-reveal] los marca ScrollReveal después de la hidratación:
    // así React no detecta atributos extra y no aparece el aviso de hidratación.
    try {
      window.dispatchEvent(new Event("optica:reveal-ready"));
    } catch (e) {
      /* noop */
    }
  }

  function schedule() {
    if (started) return;
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(boot);
    } else {
      window.setTimeout(boot, 32);
    }
  }

  function startWhenReady() {
    if (started) return;
    schedule();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", startWhenReady, { once: true });
  } else {
    startWhenReady();
  }
  /* Respaldo corto: si algo demora, igual arrancamos sin dejar el hero vacío */
  window.setTimeout(startWhenReady, 500);
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-EC"
      className={`${geistSans.variable} ${inter.variable}`}
      style={{ backgroundColor: "#f8fbfe", colorScheme: "light" }}
      suppressHydrationWarning
    >
      <body style={{ backgroundColor: "#f8fbfe" }}>
        {/* Fondo crítico: evita cualquier destello oscuro antes de cargar globals.css */}
        <style>{`html,body{background-color:#f8fbfe}html{color-scheme:light}body{margin:0}`}</style>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`
            .hero-enter{animation-play-state:running!important}
            [data-reveal],[data-reveal-stagger] > *{opacity:1!important;transform:none!important}
          `}</style>
        </noscript>
        <LightboxProvider>
          <a className="skip" href="#contenido">Saltar al contenido</a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <WhatsAppFab />
          <CitaWidget />
          <CitaRapidaSection modalOnly />
          <MobileActionBar />
          <HeroScrollCue />
          <JsonLd data={orgSchema()} />
          <ScrollReveal />
          <GlobalImageLightbox />
        </LightboxProvider>
      </body>
    </html>
  );
}
