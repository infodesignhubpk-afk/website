import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

type SeoArgs = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

const DEFAULT_OG = "/og-default.png";

// Short search copy for long titles and summaries. Concise editor entries take priority.
const searchCopy: Record<string, { title: string; description?: string }> = {
  "/": {"title":"Branding, Printing & Signage in Peshawar"},
  "/blog/3d-sign-board-price-in-pakistan": {"title":"3D Signboard Prices in Pakistan | 2027 Guide"},
  "/blog/3d-signage-peshawar": {"title":"3D Shop Signs in Peshawar | A Business Guide"},
  "/blog/acrylic-signage-peshawar": {"title":"Acrylic Signage in Peshawar | A Design Guide"},
  "/blog/advertising-agency-peshawar": {"title":"Choosing an Advertising Agency in Peshawar"},
  "/blog/advertising-company-in-kpk": {"title":"Advertising Companies in KPK | A Local Guide","description":"Explore advertising services in Khyber Pakhtunkhwa and learn what to look for when comparing signage, print and digital marketing providers."},
  "/blog/advertising-company-in-peshawar": {"title":"Advertising in Peshawar | A Business Guide","description":"Learn how local businesses in Peshawar use outdoor signs, printed materials and digital campaigns to reach customers."},
  "/blog/best-acrylic-3d-signage-advertising-company-peshawar-kpk": {"title":"Choosing Acrylic 3D Signs in Peshawar","description":"Compare acrylic lettering, lighting options and installation considerations when choosing a 3D sign supplier for your business in Peshawar."},
  "/blog/branding-agency-peshawar": {"title":"Why Branding Matters for Peshawar Businesses"},
  "/blog/flex-printing-in-peshawar-what-to-look-for": {"title":"Ordering Flex Printing in Peshawar"},
  "/blog/flex-printing-price-in-pakistan": {"title":"Flex Printing Prices in Pakistan | 2027 Guide"},
  "/blog/high-quality-printing-in-peshawar": {"title":"Guide to Quality Printing in Peshawar","description":"Compare offset, digital and large-format printing in Peshawar and learn how to choose a print method for your artwork and order size."},
  "/blog/how-to-start-printing-business-in-pakistan": {"title":"Starting a Printing Business in Pakistan 2027"},
  "/blog/large-format-printing-peshawar": {"title":"Banner & Billboard Printing in Peshawar"},
  "/blog/printing-services-peshawar": {"title":"Choosing Printing Services in Peshawar","description":"Explore common printing options for Peshawar businesses and learn which methods suit banners, brochures and other marketing materials."},
  "/blog/signage-permission-rules-peshawar": {"title":"Signage Rules and Permissions in Peshawar"},
  "/blog/social-media-marketing-peshawar": {"title":"Social Media Marketing in Peshawar | Guide"},
  "/blog/top-advertiser-in-peshawar": {"title":"How to Choose an Advertiser in Peshawar","description":"Learn what to ask an advertiser in Peshawar about previous work, campaign goals and services before choosing a partner for your business."},
  "/blog/top-signage-company-peshawar-pakistan": {"title":"Choosing a Signage Company in Peshawar","description":"Compare sign makers in Peshawar by their materials, fabrication work and installation experience before planning your next business sign."},
  "/blog/vinyl-printing-in-peshawar": {"title":"Vinyl Printing in Peshawar | A Buying Guide","description":"Explore vinyl printing options for shop windows, walls and business displays in Peshawar. Learn how the intended surface affects material choice."},
  "/cart": {"title":"Your cart","description":"Review your selected products and quantities before continuing to checkout with Design Hub."},
  "/case-studies/diamer-basha-dam-3d-signage-power-the-world": {"title":"Diamer Basha Dam 3D Signage | Case Study","description":"Read about the challenges of fabricating and installing large 3D lettering for the Power the World sign at Diamer Basha Dam."},
  "/case-studies/hbk-hypermarket-complete-signage-fitout-peshawar": {"title":"HBK Hypermarket Fit-Out | Case Study","description":"Learn how Design Hub approached the signage fit-out for HBK Hypermarket in Peshawar and applied a consistent identity across the retail space."},
  "/case-studies/kabirs-hotel-kalam-signage-design-installation-swat": {"title":"Kabir’s Hotel Kalam Signage | Case Study","description":"Follow the Kabir’s Hotel signage project in Kalam, Swat, from design and fabrication to installation on the hotel building."},
  "/case-studies/kabirs-restaurant-peshawar-signage-design-installation": {"title":"Kabir’s Restaurant Signs | Case Study","description":"Follow the design, fabrication and installation of custom restaurant signage for Kabir’s in Peshawar, from the initial brief to the finished signs."},
  "/case-studies/powerchina-vinyl-branding-rooftop-signage-diamer-basha-dam": {"title":"PowerChina Signage & Vinyl | Case Study","description":"How Design Hub combined industrial vinyl branding and rooftop signage for PowerChina at Diamer Basha Dam. Read about the brief, work and outcome."},
  "/case-studies/weplay-peshawar-interior-vinyl-signage-fitout": {"title":"WePlay Peshawar Fit-Out | Case Study","description":"Read how Design Hub planned and delivered interior vinyl graphics and signs for WePlay’s indoor amusement centre in Peshawar."},
  "/checkout": {"title":"Checkout","description":"Choose your delivery and payment options, review your order and complete checkout with Design Hub."},
  "/portfolio/diamer-basha-dam-pakistan-s-largest-3d-signage-installation-power-the-world": {"title":"Power the World | Diamer Basha Dam Signage","description":"See the large-scale Power the World lettering at Diamer Basha Dam, with project photos showing the scale and placement of the 3D sign."},
  "/portfolio/hbk-arena-wayfinding-pylon-direction-sign-peshawar": {"title":"HBK Arena Wayfinding Pylon in Peshawar","description":"See how the branded directional pylon at HBK Arena in Peshawar helps visitors find their way between different areas of the venue."},
  "/portfolio/hbk-hypermarket-complete-signage-visual-identity-fitout": {"title":"HBK Hypermarket Signage & Visual Identity","description":"Explore the signage and visual identity created for HBK Hypermarket in Peshawar, from branded displays to signs across the store."},
  "/portfolio/kabir-s-hotel-kalam-signage-design-fabrication-installation-white-forest-hotel": {"title":"Kabir’s Hotel Kalam | Signage Gallery","description":"See the signage designed, fabricated and installed for Kabir’s Hotel in Kalam, Swat, including the finished lettering on the building."},
  "/portfolio/kabirs-restaurant-peshawar": {"title":"Kabir’s Restaurant Signage in Peshawar","description":"Browse the finished signs at Kabir’s Restaurant in Peshawar and see how its visual identity was translated into fabricated lettering."},
  "/portfolio/khyber-wear-brand-packaging-print-identity": {"title":"Khyber Wear Packaging & Print Identity","description":"View the packaging and print identity created for Khyber Wear, with examples of how the brand appears across printed materials."},
  "/portfolio/powerchina-concrete-plant-corporate-vinyl-branding-diamer-basha-dam-site": {"title":"PowerChina Concrete Plant Vinyl Graphics","description":"View the corporate vinyl graphics applied to the PowerChina concrete plant at the Diamer Basha Dam site."},
  "/portfolio/powerchina-fwo-jv-headquarters-monumental-3d-rooftop-signage-diamer-basha-dam-site": {"title":"PowerChina-FWO Rooftop Signage | Diamer Basha","description":"View the 3D rooftop lettering created for the PowerChina-FWO joint venture headquarters at the Diamer Basha Dam site."},
  "/portfolio/weplay-peshawar-full-signage-interior-vinyl-fitout-for-18-000-sq-ft-indoor-amusement-centre": {"title":"WePlay Peshawar | Signs & Interior Graphics","description":"View the signs and vinyl graphics created for WePlay’s 18,000+ square foot indoor amusement centre in Peshawar."},
  "/products/3d-signage": {"title":"3D Signage & Logo Letters in Peshawar","description":"Order custom 3D letters and logo signs in Peshawar. Share your artwork, wall measurements and lighting preferences for a tailored quote."},
  "/products/indoor-outdoor-signage": {"title":"Indoor & Outdoor Signage in Peshawar","description":"Explore shop signs, indoor displays and wayfinding signs in Peshawar. Send your site photos and dimensions to discuss materials and installation."},
  "/products/interior-design": {"title":"Office & Retail Interior Design in Peshawar","description":"Plan a branded office or retail space in Peshawar. Discuss your layout, wall graphics, reception signage and finishes with Design Hub."},
  "/products/large-format-printing": {"title":"Large Format Printing in Peshawar","description":"Print banners, hoardings and building wraps in Peshawar. Send your dimensions and artwork for help choosing a material and print finish."},
  "/products/led-signage": {"title":"LED Signboards & Lightboxes in Peshawar","description":"Explore illuminated shop signs, LED letters and lightboxes in Peshawar. Share your storefront dimensions for a custom sign estimate."},
  "/products/meta-ads-facebook-instagram-advertising": {"title":"Meta Ads Management in Peshawar","description":"Plan Facebook and Instagram campaigns with Design Hub in Peshawar. Discuss your target audience, creative options, budget and campaign goals."},
  "/products/offset-printing": {"title":"Commercial Offset Printing in Peshawar","description":"Order offset printing for brochures, catalogues and other business materials in Peshawar. Share your quantity, paper size and finish for a quote."},
  "/products/social-media-marketing": {"title":"Social Media Management in Peshawar","description":"Get help with Facebook and Instagram content for your business in Peshawar. Discuss your audience, posting schedule and campaign goals."},
  "/products/vehicle-wrapping": {"title":"Car & Fleet Wrapping in Peshawar","description":"Turn your car or commercial fleet into a branded display. Explore vinyl wraps and vehicle graphics in Peshawar and request a quote."},
  "/products/vinyl-printing": {"title":"Vinyl Stickers & Window Film in Peshawar","description":"Order vinyl stickers, wall graphics and window film in Peshawar. Send your artwork, measurements and surface details to choose the right finish."},
  "/products/website-designing": {"title":"Business Website Design in Peshawar","description":"Explore website design for businesses in Peshawar. Tell us about your services, required pages and customer needs to request a project estimate."},
  "/products/website-seo": {"title":"Local SEO & Website SEO in Peshawar","description":"Explore SEO services for Peshawar businesses. Discuss your website, local search visibility and the services you want customers to find."},
  "/services": {"title":"Design & Advertising Services in Peshawar"},
  "/services/acrylic-signage-peshawar": {"title":"Acrylic Signs & 3D Letters in Peshawar"},
  "/services/branding-agency-peshawar": {"title":"Branding & Visual Identity in Peshawar"},
  "/services/facebook-ads-agency-peshawar": {"title":"Facebook & Instagram Ads Agency in Peshawar"},
  "/services/flex-printing-peshawar": {"title":"Flex & Banner Printing in Peshawar"},
  "/services/graphic-design-peshawar": {"title":"Graphic Design Services in Peshawar"},
  "/services/logo-design-peshawar": {"title":"Custom Logo Design in Peshawar"},
  "/services/printing-services-peshawar": {"title":"Digital & Offset Printing in Peshawar"},
  "/services/signage-company-peshawar": {"title":"Signage Company in Peshawar | Shop & 3D Signs"},
  "/services/social-media-marketing-peshawar": {"title":"Social Media Marketing Services in Peshawar"},
  "/services/vehicle-branding-peshawar": {"title":"Vehicle Branding & Fleet Wraps in Peshawar"},
};

export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG,
  noIndex = false,
}: SeoArgs): Metadata {
  const copy = searchCopy[path];
  const originalTitle = title.trim();
  const baseTitle = originalTitle
    .replace(/^(?:Design Hub)\s*\|\s*/i, "")
    .replace(/\s*(?:\||—|–|-)\s*Design Hub(?: Peshawar| Advertising)?$/i, "")
    .trim() || originalTitle;
  const concise = copy && (originalTitle.length > 47 || path === "/") ? copy.title : baseTitle;
  const suffix = (concise + " | " + siteConfig.name).length > 60 ? "Design Hub" : siteConfig.name;
  const pageTitle = /\bDesign Hub\b/i.test(concise) ? concise : concise + " | " + suffix;
  if (copy?.description && (description.length > 160 || (noIndex && description.length < 70))) {
    description = copy.description;
  }
  title = pageTitle;
  const url = absoluteUrl(siteConfig.url, path);
  const ogImage = absoluteUrl(siteConfig.url, image);

  return {
    title: { absolute: pageTitle },
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_PK",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    other: process.env.NEXT_PUBLIC_GSC_VERIFICATION
      ? { "google-site-verification": process.env.NEXT_PUBLIC_GSC_VERIFICATION }
      : undefined,
  };
}
