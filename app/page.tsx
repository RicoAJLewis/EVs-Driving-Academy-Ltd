import { HeroBanner } from "@/components/hero/HeroBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { SiteFooter } from "@/components/site/SiteFooter";


export default function HomePage() {
  const locationUrl = "https://maps.app.goo.gl/G1Z8dtUL7MDdC5pr8?g_st=iw";

  return (
    <>
      <main>
        <HeroBanner locationUrl={locationUrl} />
        <AboutSection />
        <ReviewsSection />
      </main>
      <SiteFooter />
    </>
  );
}
