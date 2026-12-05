/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    // AVIF pesa ~20-30 % menos que WebP. Next elige el mejor formato que
    // soporte el navegador y mantiene WebP como respaldo.
    formats: ["image/avif", "image/webp"],
    // Las imágenes optimizadas se guardan un mes en la caché de Vercel.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Los archivos de /public se servían con max-age=0 y se revalidaban
        // en cada visita. Son estáticos: se pueden cachear un año.
        source: "/:path*.:ext(webp|jpg|jpeg|png|svg|ico|woff2|pdf)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};
export default nextConfig;
