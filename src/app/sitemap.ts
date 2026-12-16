import type { MetadataRoute } from "next";

const SITE_URL = "https://www.agenciaslick.com.br";

/** Páginas públicas. As de /obrigado ficam de fora (são noindex). */
const PAGINAS: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/site", priority: 0.9 },
  { path: "/planejadores", priority: 0.8 },
  { path: "/clinicas", priority: 0.8 },
  { path: "/privacidade", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
