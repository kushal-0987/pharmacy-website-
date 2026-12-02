import {
  Clock3,
  Droplets,
  FlaskConical,
  Footprints,
  HandHeart,
  HeartPulse,
  MapPin,
  Pill,
  ClipboardCheck,
  Stethoscope,
  Truck,
  type LucideIcon,
} from "lucide-react";

export const COMPANY = {
  name: "Two Brothers Healthcare Pvt. Ltd.",
  short: "Two Brothers Healthcare",
  location: "Sanagau, Lalitpur",
  established: "2083 B.S.",
} as const;

export const MAPS_QUERY = "Sanagau, Lalitpur, Nepal";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`;

export type ServiceCategory = "Home care" | "Lab & diagnostics" | "Pharmacy";
export type ServiceSetting = "Home" | "Pharmacy";
export type ServicePlanning = "appointment" | "request" | "visit";

export type Service = {
  key: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  category: ServiceCategory;
  setting: ServiceSetting;
  planning: ServicePlanning;
  details: string[];
};

export const SERVICES: Service[] = [
  {
    key: "doctor-home-visits",
    title: "Doctor Home Visits",
    tagline: "By appointment",
    description:
      "A doctor visits you at home by appointment for a professional assessment, clear guidance and next steps.",
    icon: Stethoscope,
    category: "Home care",
    setting: "Home",
    planning: "appointment",
    details: [
      "A doctor visits you at home",
      "Appointments arranged around your needs",
      "Time to discuss symptoms and concerns",
    ],
  },
  {
    key: "home-nursing",
    title: "Home Nursing Care",
    tagline: "Professional support at home",
    description:
      "Professional nursing support brought to the patient’s home, with care shaped around comfort and everyday needs.",
    icon: HeartPulse,
    category: "Home care",
    setting: "Home",
    planning: "request",
    details: [
      "Professional nursing support at home",
      "Care shaped around the patient’s needs",
      "Support for comfort and recovery",
    ],
  },
  {
    key: "home-lab-tests",
    title: "Lab Tests at Home",
    tagline: "Sample collection at home",
    description:
      "Home sample collection and diagnostic testing arranged for you, without an extra trip when you need care.",
    icon: FlaskConical,
    category: "Lab & diagnostics",
    setting: "Home",
    planning: "request",
    details: [
      "Sample collection arranged at home",
      "Diagnostic testing coordinated for you",
      "Ask which tests are available",
    ],
  },
  {
    key: "medicine-delivery",
    title: "Medicine Delivery",
    tagline: "Genuine medicines, delivered",
    description:
      "Genuine medicines delivered to your home, backed by clear guidance from your neighbourhood pharmacy team.",
    icon: Truck,
    category: "Pharmacy",
    setting: "Home",
    planning: "request",
    details: [
      "Genuine medicines delivered to your home",
      "Clear guidance from our pharmacy team",
      "Convenient support close to home",
    ],
  },
  {
    key: "quality-medicines",
    title: "Quality Medicines",
    tagline: "Trusted and genuine",
    description:
      "Carefully sourced, genuine medicines, dispensed with clear and honest guidance on how to take them.",
    icon: Pill,
    category: "Pharmacy",
    setting: "Pharmacy",
    planning: "visit",
    details: [
      "Carefully sourced, genuine medicines",
      "Clear directions for use",
      "Open 24/7 when you need us",
    ],
  },
  {
    key: "prescription-support",
    title: "Prescription & Health Guidance",
    tagline: "Understand your care",
    description:
      "Friendly, knowledgeable support to help you understand prescriptions, dose timing and everyday health needs.",
    icon: ClipboardCheck,
    category: "Pharmacy",
    setting: "Pharmacy",
    planning: "visit",
    details: [
      "Bring your prescription or health question",
      "Understand dose and timing",
      "Friendly, knowledgeable support",
    ],
  },
];

export const SERVICE_CATEGORIES = ["All", "Home care", "Lab & diagnostics", "Pharmacy"] as const;
export type ServiceFilter = (typeof SERVICE_CATEGORIES)[number];

export type Feature = {
  key: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  link?: { label: string; href: string };
};

export const FEATURES: Feature[] = [
  {
    key: "medicines",
    title: "Quality Medicines",
    tagline: "Trusted & Genuine",
    description:
      "Carefully sourced, genuine medicines, dispensed with clear and honest guidance on how to take them.",
    icon: Pill,
  },
  {
    key: "care",
    title: "Expert Care",
    tagline: "Professional Support",
    description:
      "Friendly, knowledgeable support to help you understand your prescriptions and everyday health needs.",
    icon: Stethoscope,
  },
  {
    key: "service",
    title: "24/7 Service",
    tagline: "Always Here for You",
    description:
      "Health needs don't keep office hours. Day or night, we're here when you need us.",
    icon: Clock3,
  },
  {
    key: "health",
    title: "Better Health",
    tagline: "A Healthier Community",
    description:
      "Working every day toward a healthier, happier Sanagau, one family and one visit at a time.",
    icon: HeartPulse,
  },
  {
    key: "location",
    title: "Sanagau, Lalitpur",
    tagline: "Our Location",
    description: "Your neighbourhood pharmacy, close to home in Sanagau, Lalitpur.",
    icon: MapPin,
    link: { label: "Get directions", href: MAPS_URL },
  },
];

export type HealthTip = { title: string; body: string; icon: LucideIcon };

export const HEALTH_TIPS: HealthTip[] = [
  { title: "Stay hydrated", body: "Drink water regularly through the day, more in warm weather.", icon: Droplets },
  {
    title: "Take medicines as directed",
    body: "Follow the dose and timing on your prescription. Ask us if you're unsure.",
    icon: ClipboardCheck,
  },
  { title: "Keep moving", body: "A daily walk supports your heart and lifts your mood.", icon: Footprints },
];

export const CARE_STEPS = [
  {
    title: "Choose your care",
    body: "Explore home visits, nursing, lab tests, medicine delivery or pharmacy support.",
    icon: HandHeart,
  },
  {
    title: "Make a care note",
    body: "Use our planner to organise the service, preferred day and time you need.",
    icon: ClipboardCheck,
  },
  {
    title: "Arrange with our team",
    body: "Visit us in Sanagau to confirm the details, availability and next steps.",
    icon: MapPin,
  },
] satisfies { title: string; body: string; icon: LucideIcon }[];

/** Events let navigation, search and service cards open the right interactive section. */
export const FEATURE_EVENT = "tbh:feature";
export const SERVICE_EVENT = "tbh:service";
export const PLAN_SERVICE_EVENT = "tbh:plan-service";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

export function goToFeature(index: number) {
  window.dispatchEvent(new CustomEvent<number>(FEATURE_EVENT, { detail: index }));
  scrollToId("services");
}

export function goToService(index: number) {
  window.dispatchEvent(new CustomEvent<number>(SERVICE_EVENT, { detail: index }));
  scrollToId("services");
}

export function planService(key: string) {
  window.dispatchEvent(new CustomEvent<string>(PLAN_SERVICE_EVENT, { detail: key }));
  scrollToId("planner");
}
