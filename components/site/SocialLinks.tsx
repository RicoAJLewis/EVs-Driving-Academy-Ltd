import { siteConfig } from "@/lib/site-config";

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "TikTok", href: siteConfig.social.tiktok },
  { label: "Facebook", href: siteConfig.social.facebook }
].filter((item) => Boolean(item.href));

export function SocialLinks() {
  if (socialLinks.length === 0) {
    return null;
  }

  return (
    <nav aria-label={`${siteConfig.shortName} social links`} className="site-social-links">
      {socialLinks.map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
          {item.label}
        </a>
      ))}
    </nav>
  );
}
