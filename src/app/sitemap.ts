import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const home = {
    url: site.url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 1,
  };
  const svc = Object.values(services).map((s) => ({
    url: `${site.url}${s.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const extra = [
    "/diagnostico-oftalmologico-loja",
    "/cirugia-ocular-loja",
    "/baja-vision-loja",
  ].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  return [home, ...svc, ...extra];
}
