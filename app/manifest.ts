import type { MetadataRoute } from "next";

// Makes Verity installable as an app (Android, iPhone, Windows, Mac, ChromeOS).
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Verity",
    short_name: "Verity",
    description: "Your personal helper friend. Track tasks, stay focused and build a streak.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ebd65f",
    theme_color: "#6ba3d6",
    categories: ["productivity", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
