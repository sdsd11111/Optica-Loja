/**
 * Datos del negocio. Todo lo marcado con VERIFICAR debe confirmarse con Fernando
 * antes de publicar (aparece en el sitio y en los datos estructurados de Google).
 */
const OFFICIAL_SITE_URL = "https://www.opticalojaec.com";

/**
 * El dominio canónico oficial nunca debe ser el de un preview de Vercel.
 * Si la variable de entorno apunta a *.vercel.app (por ejemplo, por una
 * configuración antigua del proyecto), se usa el dominio oficial para que
 * canonical, sitemap, robots y Open Graph sean siempre correctos.
 */
function resolveSiteUrl(value: string | undefined): string {
  const candidate = value?.trim();
  if (!candidate) return OFFICIAL_SITE_URL;
  try {
    const parsed = new URL(candidate);
    if (parsed.hostname.endsWith(".vercel.app")) return OFFICIAL_SITE_URL;
    return candidate.replace(/\/$/, "");
  } catch {
    return OFFICIAL_SITE_URL;
  }
}

export const site = {
  name: "Óptica Loja",
  tagline: "¡Lo mejor para tus ojos!",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),

  // Teléfonos oficiales de Óptica Loja
  phone: "072 586217",
  phoneHref: "tel:+59372586217",
  whatsapp: "593984570666",
  whatsappDisplay: "098 457 0666",

  // VERIFICAR: la dirección se leía cortada en la captura.
  address: {
    street: "Calle 10 de Agosto, entre Olmedo y Juan José Peña",
    city: "Loja",
    region: "Loja",
    country: "EC",
  },
  mapsQuery: "Optica Loja, calle 10 de Agosto, Loja, Ecuador",

  // VERIFICAR: completar horarios reales. Con la lista vacía el sitio muestra "escríbenos por WhatsApp".
  hours: [] as { days: string[]; opens: string; closes: string }[],

  social: {
    instagram: "https://www.instagram.com/optica.loja",
    facebook: "https://www.facebook.com/share/1MqM8WR39J/",
    google: "https://share.google/pyI8nkYWmNyJr2XP1",
  },

  // VERIFICAR: cifras de la reunión (190 reseñas, 4.9). Se muestran en pantalla; no se envían a Google como datos estructurados.
  rating: { value: "4.9", count: "190+" },
  years: "más de 25 años",

  googleReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/maps/search/?api=1&query=Optica+Loja+Loja+Ecuador",

  // Pon `null` para ocultar la promoción en todo el sitio.
  promo: {
    text: "Compra tus lentes con lunas ZEISS y recibe un 2.º par de lunas sin costo.",
    note: "Aplican condiciones. Consulta en la óptica.",
  } as { text: string; note: string } | null,

  // VERIFICAR antes de publicar precios.
  prices: { optometry: 15, ophthalmology: 50, lensesFrom: 25 },
};

export const waLink = (text: string) =>
  `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(text)}`;

export const navGroups = [
  {
    title: "Optometría & Salud Visual",
    items: [
      { href: "/examen-visual-loja", label: "Examen Visual Computarizado" },
      { href: "/terapia-visual-estrabismo-loja", label: "Terapia Visual (Estrabismo y Ambliopía)" },
      { href: "/lentes-de-contacto-loja", label: "Adaptación de Lentes de Contacto" },
      { href: "/baja-vision-loja", label: "Baja Visión & Ayudas Ópticas" },
      { href: "/lentes-zeiss-loja", label: "Lunas ZEISS & Laboratorio" },
    ],
  },
  {
    title: "Oftalmología & Diagnóstico Clínico",
    items: [
      { href: "/centro-oftalmologico-loja", label: "Consulta & Atención Oftalmológica" },
      { href: "/diagnostico-oftalmologico-loja", label: "Diagnóstico Tecnológico (Pentacam, OCT)" },
      { href: "/cirugia-ocular-loja", label: "Cirugía Ocular & Láser" },
    ],
  },
];

export const nav = [
  { href: "/examen-visual-loja", label: "Examen visual" },
  { href: "/terapia-visual-estrabismo-loja", label: "Terapia visual" },
  { href: "/lentes-de-contacto-loja", label: "Lentes de contacto" },
  { href: "/baja-vision-loja", label: "Baja visión" },
  { href: "/lentes-zeiss-loja", label: "Lunas ZEISS" },
  { href: "/centro-oftalmologico-loja", label: "Consulta oftalmológica" },
  { href: "/diagnostico-oftalmologico-loja", label: "Diagnóstico tecnológico" },
];
