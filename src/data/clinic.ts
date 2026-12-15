export interface NavItem {
  label: string;
  href: string;
}

export interface ClinicApproachPillar {
  id: string;
  title: string;
  description: string;
  icon: "message" | "shield";
}

export const CLINIC_INFO = {
  name: "Jaffna Dental Clinic",
  subtitle: "Dr. Purushothaman's Dental Clinic",
  doctorName: "Dr. Purushothaman",
  partnerName: "Jaffna Dental Implant Centre",
  partnerLine: "In partnership with Jaffna Dental Implant Centre",
  partnerBadgeLabel: "Jaffna Dental Implant Centre Partner",
  partnerSupportLabel: "Doctor · Health & Beauty",
  addressShort: "181 KKS Road, Jaffna",
  addressRegion: "Northern Province, Sri Lanka.",
  addressFull: "181 KKS Road, Jaffna, Northern Province, Sri Lanka",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=181+KKS+Road+Jaffna+Sri+Lanka",
  phoneDisplay: "075 975 9828",
  phoneHref: "tel:0759759828",
  email: "jdcphotos123@gmail.com",
  emailHref: "mailto:jdcphotos123@gmail.com",
  categoryBadge: "Medical & Health – Jaffna",
  followersBadge: "191 Community Followers",
  followersShort: "191 Followers",
  specialtyFocus: "Implants & Care",
  quote: "We are happy to provide a world-class treatment to our society.",
  heroHeading: "World-Class Dental Care for Our Jaffna Community",
  heroDescription:
    "Led by Dr. Purushothaman in partnership with Jaffna Dental Implant Centre, we deliver gentle preventive dentistry, clear aligners, and permanent dental implants at 181 KKS Road, Jaffna.",
  approachLabel: "OUR APPROACH",
  approachHeading: "Trusted Clinical Standards Right on KKS Road",
  approachDescription:
    "Located centrally at 181 KKS Road in Jaffna, our clinic combines everyday family dentistry with specialized restorative and orthodontic care alongside Jaffna Dental Implant Centre.",
  footerDescription:
    "Providing gentle preventive dentistry, custom clear aligners, and permanent dental implants for families across Jaffna in partnership with Jaffna Dental Implant Centre.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact", href: "#contact" },
];

export const APPROACH_PILLARS: ClinicApproachPillar[] = [
  {
    id: "clear-communication",
    title: "Clear Communication",
    description:
      "Transparent treatment plans explained in English or Tamil.",
    icon: "message",
  },
  {
    id: "clinical-hygiene",
    title: "Clinical Hygiene",
    description:
      "Strict sterilization protocols for every consultation and procedure.",
    icon: "shield",
  },
];

export const TREATMENT_FORM_OPTIONS = [
  "Routine Checkup & Tartar Removal",
  "Clear Aligners",
  "Dental Implants",
  "General Dental Consultation",
  "Other Treatments",
] as const;

export type TreatmentOption = (typeof TREATMENT_FORM_OPTIONS)[number];
