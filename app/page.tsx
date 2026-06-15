import { readFile } from "fs/promises";
import path from "path";
import { HeroBanner } from "@/components/hero/HeroBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { setmoreReviews } from "@/lib/reviews-data";
import { siteConfig } from "@/lib/site-config";

function normalizeAboutCopy(content: string) {
  return content
    .replaceAll("\u00e2\u20ac\u2122", "'")
    .replaceAll("\u00e2\u20ac\u0153", '"')
    .replaceAll("\u00e2\u20ac\u009d", '"')
    .replaceAll("\u00e2\u20ac\u201d", "-")
    .replaceAll("\u00e2\u20ac\u201c", "-");
}

async function getAboutParagraphs() {
  const aboutFilePath = path.join(process.cwd(), "about section", "about.txt");
  const rawCopy = await readFile(aboutFilePath, "utf8");
  const normalizedCopy = normalizeAboutCopy(rawCopy).trim();
  const paragraphs = normalizedCopy
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  if (paragraphs[0]?.toLowerCase().startsWith("about ev")) {
    return paragraphs.slice(1);
  }

  return paragraphs;
}

export default async function HomePage() {
  const aboutParagraphs = await getAboutParagraphs();

  return (
    <>
      <main>
        <HeroBanner locationUrl={siteConfig.location.url} />
        <AboutSection paragraphs={aboutParagraphs} />
        <ReviewsSection setmoreReviews={setmoreReviews} />
      </main>
      <SiteFooter />
    </>
  );
}
