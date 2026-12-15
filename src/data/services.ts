export interface FeaturedServiceShowcase {
  id: string;
  tag: string;
  title: string;
  description: string;
  secondaryNote: string;
  ctaLabel: string;
  primaryImage: {
    src: string;
    alt: string;
  };
  detailImage: {
    src: string;
    alt: string;
  };
  partnerLabel: string;
  highlights: string[];
}

export interface DentalServiceCard {
  id: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES_SECTION_COPY = {
  eyebrow: "OUR DENTAL SERVICES",
  heading: "Complete Dental Care for Every Smile.",
  description:
    "Explore our dental treatment options designed to support your oral health, comfort and confidence.",
} as const;

export const FEATURED_SERVICES: FeaturedServiceShowcase[] = [
  {
    id: "clear-aligners",
    tag: "Orthodontic Alignment",
    title: "Clear Aligners for a Neat Smile.",
    description:
      "Straighten your teeth comfortably without metal brackets or wires. Custom-moulded clear aligners fit discreetly and can be removed easily for meals, brushing, and everyday routines.",
    secondaryNote:
      "Available through our partnership with Jaffna Dental Implant Centre for teens and adults seeking a balanced, confident smile.",
    ctaLabel: "Enquire About Clear Aligners",
    primaryImage: {
      src: "/images/clear-aligners.jpg",
      alt: "Transparent custom-moulded orthodontic clear aligner trays",
    },
    detailImage: {
      src: "/images/clear-aligners-detail.jpg",
      alt: "Close-up of a hand holding a transparent clear dental aligner",
    },
    partnerLabel: "With Jaffna Dental Implant Centre",
    highlights: [
      "Nearly invisible daily wear",
      "Removable for eating & brushing",
      "Tailored orthodontic guidance",
    ],
  },
  {
    id: "dental-implants",
    tag: "Restorative Implantology",
    title: "Dental Implants for Missing Teeth.",
    description:
      "A reliable, long-lasting approach to replacing missing teeth. Dental implants help restore comfortable biting strength, support natural jawbone structure, and blend seamlessly with your surrounding teeth.",
    secondaryNote:
      "Planned collaboratively alongside Jaffna Dental Implant Centre with clear step-by-step guidance at every stage.",
    ctaLabel: "Enquire About Dental Implants",
    primaryImage: {
      src: "/images/dental-implants.jpg",
      alt: "Precision ceramic crown and titanium dental implant model",
    },
    detailImage: {
      src: "/images/dental-implants-detail.jpg",
      alt: "Anatomical cross-section model illustrating how a dental implant supports a replacement tooth",
    },
    partnerLabel: "With Jaffna Dental Implant Centre",
    highlights: [
      "Natural appearance & comfort",
      "Protects neighboring healthy teeth",
      "Long-term restorative stability",
    ],
  },
];

export const ADDITIONAL_SERVICES: DentalServiceCard[] = [
  {
    id: "tartar-plaque-removal",
    title: "Tartar & Plaque Removal",
    category: "Oral Hygiene",
    description:
      "Gentle professional scaling to remove hardened tartar and plaque deposits, helping protect gums and maintain fresh breath.",
    imageSrc: "/images/tartar-removal.jpg",
    imageAlt: "Dental mirror examination during a gentle professional teeth cleaning",
  },
  {
    id: "routine-dental-checkups",
    title: "Routine Dental Checkups",
    category: "Preventive Exam",
    description:
      "Calm, thorough dental checkups to monitor teeth and gums early and keep everyday oral health on track.",
    imageSrc: "/images/dental-checkup.jpg",
    imageAlt: "Dental professionals reviewing a patient's dental scan during a routine checkup",
  },
  {
    id: "general-dental-consultations",
    title: "General Dental Consultations",
    category: "Personal Guidance",
    description:
      "One-on-one consultations to discuss dental concerns, review findings clearly, and plan comfortable next steps.",
    imageSrc: "/images/patient-care.jpg",
    imageAlt: "Dentist reviewing patient dental treatment information in a calm clinical setting",
  },
  {
    id: "preventive-dental-care",
    title: "Preventive Dental Care",
    category: "Long-Term Health",
    description:
      "Practical oral hygiene support and preventive care focused on keeping enamel strong and preventing common dental issues.",
    imageSrc: "/images/dental-tools.jpg",
    imageAlt: "Clean sterile stainless steel dental examination instruments prepared on a clinical tray",
  },
  {
    id: "orthodontic-treatment",
    title: "Orthodontic Treatment",
    category: "Smile Alignment",
    description:
      "Orthodontic assessments and alignment options designed to support bite harmony and a neat, confident smile.",
    imageSrc: "/images/clear-aligners-detail.jpg",
    imageAlt: "Clear orthodontic aligner held up to show transparent discreet tooth alignment",
  },
  {
    id: "dental-implant-consultations",
    title: "Dental Implant Consultations",
    category: "Implant Planning",
    description:
      "Dedicated implant consultations in partnership with Jaffna Dental Implant Centre to explore tooth replacement options.",
    imageSrc: "/images/dental-implants-detail.jpg",
    imageAlt: "Educational dental implant model demonstrating crown and titanium fixture placement",
  },
];
