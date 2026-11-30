import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hazzatun-E-Jahan — SQA Engineer Portfolio" },
      {
        name: "description",
        content:
          "Hazzatun-E-Jahan, SQA Engineer in Dhaka with 4+ years of manual and automation testing experience across web, mobile, ERP, and aviation products.",
      },
      { property: "og:title", content: "Hazzatun-E-Jahan — SQA Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Explore Hazzatun-E-Jahan’s manual and automation testing experience, professional projects, education, and training.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
