import type { Metadata } from "next";
import { AcademyLogin } from "@/components/academy/AcademyLogin";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Login to EV Academy",
  description: `Access tutorials, lesson videos, and helpful content from ${siteConfig.shortName}.`
};

export default function AcademyLoginPage() {
  return <AcademyLogin />;
}
