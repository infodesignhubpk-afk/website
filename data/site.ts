import type { SiteConfig } from "@/types";

const env = process.env;

export const siteConfig: SiteConfig = {
  name: "Design Hub Advertising Company",
  legalName: "Design Hub Advertising Company",
  shortDescription:
    "Branding, printing, signage and digital marketing agency in Peshawar.",
  url: env.NEXT_PUBLIC_SITE_URL ?? "https://www.designhub.com.pk",
  phone: env.NEXT_PUBLIC_PHONE ?? "+923139093537",
  phoneDisplay: "+92 313 9093537",
  whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923139093537",
  email: env.NEXT_PUBLIC_EMAIL ?? "info.designhubpk@gmail.com",
  address: {
    street: "Office No. G-12, Karimi Trade Center, Qissa Khawani Bazaar Jhangi Muhallah",
    locality: "Peshawar",
    region: "Khyber Pakhtunkhwa",
    postalCode: "25000",
    country: "PK",
  },
  geo: {
    latitude: 34.0070058,
    longitude: 71.567736,
  },
  openingHours: [
    { days: "Mon–Sat", hours: "9:00 AM – 6:00 PM" },
    { days: "Sun", hours: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/designhubpak",
    instagram: "https://www.instagram.com/designhub.pk/",
    linkedin: "https://pk.linkedin.com/company/design-hub-advertiser",
    youtube: "https://www.youtube.com/@designhub811",
  },
  founded: 2013,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Shop" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const trustStats = [
  { value: "500+", label: "Projects delivered" },
  { value: "200+", label: "Happy clients" },
  { value: "2013", label: "Serving Peshawar since" },
] as const;
