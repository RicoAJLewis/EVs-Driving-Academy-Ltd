import { siteConfig } from "@/lib/site-config";

type BookingCTAProps = {
  className?: string;
  label?: string;
};

export function BookingCTA({ className, label = siteConfig.booking.label }: BookingCTAProps) {
  if (!siteConfig.booking.url) {
    return null;
  }

  return (
    <a
      href={siteConfig.booking.url}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {label}
    </a>
  );
}
