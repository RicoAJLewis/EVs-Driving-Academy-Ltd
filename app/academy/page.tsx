import type { Metadata } from "next";
import { AcademyLanding } from "@/components/academy/AcademyLanding";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "EV Academy",
  description: `Watch helpful tutorials, lesson previews, and tips from ${siteConfig.shortName}.`
};

export default function AcademyPage() {
  return <AcademyLanding />;
}
