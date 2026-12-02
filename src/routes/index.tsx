import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import bodyHtml from "../landing/body.html?raw";
import scriptJs from "../landing/script.js?raw";
import { HomeServiceLinks } from "@/features/service/home-service-links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PT. Viena Trans Mandiri - Solusi Logistik Anda" },
      { name: "description", content: "Freight forwarding, customs brokerage, warehousing and distribution across Indonesia since 1995." },
      { property: "og:title", content: "PT. Viena Trans Mandiri - Solusi Logistik Anda" },
      { property: "og:description", content: "Freight forwarding, customs brokerage, warehousing and distribution across Indonesia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const el = document.createElement("script");
    // Wrapped so re-mounts don't redeclare top-level consts; functions used by inline handlers are exported to window.
    const names = Array.from(scriptJs.matchAll(/^\s*function\s+(\w+)/gm)).map((m) => m[1]);
    el.textContent = `(function(){${scriptJs}\n${names.map((n) => `window.${n}=${n};`).join("")}})();`;
    document.body.appendChild(el);
    return () => el.remove();
  }, []);
  return <><div className="landing" dangerouslySetInnerHTML={{ __html: bodyHtml }} /><HomeServiceLinks /></>;
}
