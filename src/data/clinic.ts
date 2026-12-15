export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: "heart" | "sparkles" | "handshake" | "message" | "shield" | "mapPin";
}

export const CLINIC_INFO = {
  name: "Jaffna Dental Clinic",
  subtitle: "Dr. Purushothaman's Dental Clinic",
  doctorName: "Dr. Purushothaman",
  partnerName: "Jaffna Dental Implant Centre",
  partnerLine: "In partnership with Jaffna Dental Implant Centre",
  partnerBannerHeading: "In Partnership with Jaffna Dental Implant Centre",
  partnerBannerText:
    "Working together to provide access to specialised implant and orthodontic treatment options.",
  addressShort: "181 KKS Road, Jaffna",
  addressRegion: "Northern Province, Sri Lanka.",
  addressFull: "181 KKS Road, Jaffna, Northern Province, Sri Lanka",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=181+KKS+Road+Jaffna+Sri+Lanka",
  phoneDisplay: "075 975 9828",
  phoneHref: "tel:0759759828",
  email: "jaffnaimplant@gmail.com",
  emailHref: "mailto:jaffnaimplant@gmail.com",
  heroBrandBadge: "MEDICAL & HEALTH – JAFFNA",
  heroFollowersBadge: "191 Community Followers",
  heroHeading: "World-Class Dental Care for Our Jaffna Community",
  heroDescription:
    "Led by Dr. Purushothaman in partnership with Jaffna Dental Implant Centre, we deliver gentle preventive dentistry, clear aligners, and permanent dental implants at 181 KKS Road, Jaffna.",
  footerDescription:
    "Providing gentle preventive dentistry, clear aligners, and permanent dental implants for families in Jaffna alongside Jaffna Dental Implant Centre.",
  creditName: "Global Pearl Ventures",
  creditUrl: "https://globalpearlventures.com/",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About Us", href: "#about", sectionId: "about" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Why Choose Us", href: "#why-choose-us", sectionId: "why-choose-us" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

export const ABOUT_SECTION_COPY = {
  eyebrow: "ABOUT OUR CLINIC",
  heading: "Dedicated to Creating Healthy and Confident Smiles.",
  paragraphOne:
    "Jaffna Dental Clinic, led by Dr. Purushothaman, is committed to providing dental care for the Jaffna community. Located at 181 KKS Road, our clinic offers general dental services alongside specialised treatment options in partnership with Jaffna Dental Implant Centre.",
  paragraphTwo:
    "Our approach focuses on understanding each patient's dental needs, explaining available treatment options and creating a comfortable experience throughout their dental care journey.",
  ctaLabel: "Explore Our Services",
} as const;

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: "patient-centred-care",
    title: "Patient-Centred Care",
    description:
      "Understanding individual dental needs and providing appropriate treatment guidance.",
    icon: "heart",
  },
  {
    id: "comprehensive-services",
    title: "Comprehensive Dental Services",
    description:
      "A range of dental treatments to support everyday oral health.",
    icon: "sparkles",
  },
  {
    id: "specialised-options",
    title: "Specialised Treatment Options",
    description:
      "Access to orthodontic and implant treatment options through the clinic's partnership.",
    icon: "handshake",
  },
];

export const WHY_CHOOSE_SECTION_COPY = {
  eyebrow: "WHY CHOOSE US",
  heading: "Your Smile Deserves Thoughtful Dental Care.",
  description:
    "At Jaffna Dental Clinic, we focus on providing a welcoming environment, clear communication and dental treatment options that support your oral health.",
} as const;

export const WHY_CHOOSE_FEATURES: HighlightItem[] = [
  {
    id: "patient-focused-approach",
    title: "Patient-Focused Approach",
    description:
      "Understanding your concerns and providing care based on your individual dental needs.",
    icon: "heart",
  },
  {
    id: "clear-communication",
    title: "Clear Communication",
    description:
      "Explaining treatment options and procedures in a simple and understandable way.",
    icon: "message",
  },
  {
    id: "comprehensive-dental-care",
    title: "Comprehensive Dental Care",
    description:
      "Access to general dental services and specialised treatment options.",
    icon: "shield",
  },
  {
    id: "convenient-location",
    title: "Convenient Jaffna Location",
    description: "Conveniently located at 181 KKS Road, Jaffna.",
    icon: "mapPin",
  },
];

export const CONTACT_SECTION_COPY = {
  eyebrow: "VISIT US",
  heading: "Find Our Clinic in Jaffna",
  description:
    "Conveniently located on Kankesanthurai (KKS) Road, Jaffna. Get in touch with our clinic for information about our dental services and treatment options.",
  mapsButtonLabel: "Find Us on Google Maps",
} as const;
