import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/portfolio/Portfolio";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaishnavi Lande — Site Reliability Engineer" },
      {
        name: "description",
        content:
          "Vaishnavi Lande, Site Reliability Engineer at Morgan Stanley, Mumbai. Projects and notes on automation, observability and resilient systems.",
      },
      { property: "og:title", content: "Vaishnavi Lande — Site Reliability Engineer" },
      {
        property: "og:description",
        content:
          "Building resilient systems through automation, observability and incident response. Explore my projects, experience and systems notes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
