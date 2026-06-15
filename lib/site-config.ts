export const siteConfig = {
  businessName: "EVs Driving Academy Ltd",
  shortName: "EVs Driving Academy",
  tagline: "Learn to drive with confidence",
  description:
    "Professional driving lessons to help you become road ready, safe, and confident.",

  urls: {
    production: "https://evsdrivingacademy.com",
    preview: "https://evs-driving-academy-ltd.vercel.app"
  },

  contact: {
    phone: "",
    whatsapp: "+1(868) 727-0152",
    email: ""
  },

  social: {
    instagram:
      "https://www.instagram.com/evsdrivingacademy?igsh=OHBsNmJpZHB5b200",
    tiktok: "https://www.tiktok.com/@rasta.driving.ins",
    facebook: ""
  },

  booking: {
    provider: "Setmore",
    url: "https://evsdrivingacademy.setmore.com",
    label: "Book a Lesson"
  },

  branding: {
    logo: "/images/logo/website-logo.png",
    primaryColor: "",
    accentColor: "",
    backgroundColor: ""
  },

  location: {
    label: "Location",
    url: "https://maps.app.goo.gl/G1Z8dtUL7MDdC5pr8?g_st=iw"
  },

  navigation: [
    { label: "Home", href: "/", external: false },
    { label: "Bookings", href: "https://evsdrivingacademy.setmore.com", external: true },
    { label: "Academy", href: "/academy", external: false },
    { label: "About", href: "/#about", external: false },
    { label: "Reviews", href: "/#reviews", external: false }
  ]
} as const;

export type SiteConfig = typeof siteConfig;
