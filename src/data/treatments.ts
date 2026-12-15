import type { TreatmentOption } from "./clinic";

export interface FeaturedTreatment {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  partnerBadge: string;
  updatedDate: string;
  categoryTag: string;
  formOption: TreatmentOption;
}

export interface CompactService {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: "sparkles" | "heart";
  formOption: TreatmentOption;
}

export const TREATMENTS_SECTION_COPY = {
  eyebrow: "SPECIALIZED CARE",
  heading: "Treatments Built Around Comfort & Long-Term Health",
  description:
    "From discreet orthodontic aligners and permanent implants to routine tartar removal, every visit is tailored to help you eat, smile and feel your best.",
} as const;

export const FEATURED_TREATMENTS: FeaturedTreatment[] = [
  {
    id: "clear-aligners",
    title: "Clear Aligners for a Neat Smile",
    description:
      "Straighten your teeth comfortably without metal brackets or wires. Our custom-moulded clear aligners are removable for meals and brushing, helping you achieve a balanced, confident smile discreetly.",
    ctaLabel: "Request Aligner Assessment",
    imageSrc: "/images/clear-aligners.jpg",
    imageAlt:
      "Custom-moulded transparent orthodontic clear aligners displayed in clean clinical lighting",
    partnerBadge: "Jaffna Dental Implant Centre",
    updatedDate: "Updated 26 Aug 2026",
    categoryTag: "Orthodontics",
    formOption: "Clear Aligners",
  },
  {
    id: "dental-implants",
    title: "Dental Implants for Missing Teeth",
    description:
      "The most reliable, long-lasting solution for replacing missing teeth. Dental implants restore natural biting strength, preserve jawbone structure, and blend seamlessly with your surrounding teeth.",
    ctaLabel: "Schedule Implant Consult",
    imageSrc: "/images/dental-implants.jpg",
    imageAlt:
      "Precision titanium and ceramic dental implant restoration model in warm clinical lighting",
    partnerBadge: "Jaffna Dental Implant Centre",
    updatedDate: "Updated 13 Aug 2026",
    categoryTag: "Implantology",
    formOption: "Dental Implants",
  },
];

export const COMPACT_SERVICES: CompactService[] = [
  {
    id: "tartar-plaque-removal",
    title: "Tartar & Plaque Removal",
    category: "Deep Ultrasonic Scaling & Gum Care",
    description:
      "That hard deposit on your teeth is not merely a stain—it is a reservoir for bacteria that can irritate gums and weaken enamel. Gentle professional cleaning removes buildup before it causes discomfort.",
    icon: "sparkles",
    formOption: "Routine Checkup & Tartar Removal",
  },
  {
    id: "anxiety-free-checkups",
    title: "Anxiety-Free Dental Checkups",
    category: "Calm, Step-by-Step Consultations",
    description:
      "Many people delay seeing a dentist out of fear or busy schedules. We explain every step clearly in plain language and proceed at your pace so routine care feels reassuring and straightforward.",
    icon: "heart",
    formOption: "General Dental Consultation",
  },
];
