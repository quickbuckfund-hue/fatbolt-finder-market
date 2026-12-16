import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import bodyHtml from "../fatbolts/body.html?raw";
import fatboltsCss from "../fatbolts/fatbolts.css?url";
import squareEdgesCss from "../fatbolts/square-edges.css?url";
import premiumCss from "../fatbolts/premium.css?url";
import catalogScript from "../fatbolts/data/catalog.txt?raw";
import storeScript from "../fatbolts/features/store/store-script.txt?raw";

const TITLE = "Fatbolts – Hardware, Tools & Building Supplies";
const DESCRIPTION =
  "Tools, fittings and building supplies for contractors, workshops and weekend fixers. Genuine brands, bulk pricing and fast delivery across India.";

// The home route ships no og:image, so hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: fatboltsCss },
      { rel: "stylesheet", href: squareEdgesCss },
      { rel: "stylesheet", href: premiumCss },
    ],
  }),
  component: Index,
});

const PAGE_MARKUP = { __html: bodyHtml };

function Index() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    // The store script wires up the markup once; a second run would double every handler.
    if (!el || el.dataset["ready"] === "1") return;
    el.dataset["ready"] = "1";
    const script = document.createElement("script");
    script.textContent = catalogScript + "\n" + storeScript;
    document.body.appendChild(script);
  }, []);

  return <div ref={root} dangerouslySetInnerHTML={PAGE_MARKUP} />;
}
