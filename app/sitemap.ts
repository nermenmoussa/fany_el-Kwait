import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://homesetupkw.com";
  const services = ["cameras","intercom","pbx","sound-system","smart-lock","fingerprint","wifi-cameras","landline","internet"];
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...services.map(s => ({ url: `${base}/services/${s}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }))
  ];
}
