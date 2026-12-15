export type UpdateFilterCategory =
  | "All Updates"
  | "Implants & Aligners"
  | "Oral Health & Community";

export interface ClinicUpdate {
  id: string;
  date: string;
  category: string;
  filterGroup: Exclude<UpdateFilterCategory, "All Updates">;
  title: string;
  description: string;
  isPartnerPost?: boolean;
}

export const UPDATE_FILTERS: UpdateFilterCategory[] = [
  "All Updates",
  "Implants & Aligners",
  "Oral Health & Community",
];

export const UPDATES_SECTION_COPY = {
  eyebrow: "PATIENT EDUCATION & NEWS",
  heading: "Recent Clinic Updates",
} as const;

export const CLINIC_UPDATES: ClinicUpdate[] = [
  {
    id: "clear-aligners-neat-smile",
    date: "26 Aug 2026",
    category: "Clear Aligners",
    filterGroup: "Implants & Aligners",
    title: "Clear Aligners for a Neat, Confident Smile",
    description:
      "Shared with Jaffna Dental Implant Centre: custom clear aligners offer a comfortable, nearly invisible path to aligned teeth for teens and adults.",
    isPartnerPost: true,
  },
  {
    id: "best-solution-dental-implants",
    date: "13 Aug 2026",
    category: "Dental Implants",
    filterGroup: "Implants & Aligners",
    title: "The Best Solution for Missing Teeth – Dental Implants",
    description:
      "In collaboration with Jaffna Dental Implant Centre, learn how modern implants restore natural function and confidence without affecting neighboring healthy teeth.",
    isPartnerPost: true,
  },
  {
    id: "what-keeps-you-from-dentist",
    date: "23 Jul 2026",
    category: "Patient Care",
    filterGroup: "Oral Health & Community",
    title: "What Keeps You From Seeing the Dentist?",
    description:
      "Whether it is past discomfort or uncertainty, early checkups prevent complex issues. Tell us your concerns—we tailor every visit to be calm and gentle.",
  },
  {
    id: "why-tartar-is-more-than-stain",
    date: "23 Feb 2026",
    category: "Oral Hygiene",
    filterGroup: "Oral Health & Community",
    title: "Why Tartar Is More Than Just a Stain",
    description:
      "That hard layer on your teeth is not just surface discoloration—tartar is a reservoir for bacteria. Regular scaling protects your gums and keeps your breath fresh.",
  },
];
