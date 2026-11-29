import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your Name — SQA Engineer Portfolio" },
      {
        name: "description",
        content:
          "SQA Engineer with 4+ years of experience in manual, API, and database testing. Explore testing expertise, demonstration case studies, and sample documentation.",
      },
      { property: "og:title", content: "Your Name — SQA Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "A quality-first approach to reliable software. Manual testing, Postman API testing, SQL validation, and demonstration case studies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Portfolio />;
}
