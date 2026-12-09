export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  icon: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  image?: string;
}

export interface Builder {
  name: string;
  tagline: string;
  description: string;
  projects: string[];
  established: string;
  logo?: string;
  logoBg?: "light" | "dark";
}

export interface BankPartner {
  name: string;
  productHighlight: string;
  logo: string;
}

export interface FeaturedProject {
  name: string;
  builder: string;
  category?: "villa";
  location: string;
  locationLink?: string;
  configurations: string;
  highlights: string[];
  rera?: string;
  indicativeStartingPrice?: string;
  priceNote?: string;
  virtualTour?: string;
  droneView?: string;
  masterLayout?: string;
  sampleVideos?: { label: string; videoId: string }[];
  detailsPage?: string;
  overview?: string;
  amenities?: string[];
  amenityGroups?: { category: string; area?: string; amenities: string[] }[];
  locationMap?: string;
  infrastructure?: string[];
  nearbyPlaces?: { category: string; places: string[] }[];
  specifications?: { category: string; details: string[] }[];
  coverImage?: string;
  coverImageFit?: "cover" | "contain";
  quickFacts?: { label: string; value: string }[];
  galleryImages?: { src: string; alt: string }[];
  video?: string;
  priceTableRows?: { label: string; area?: string; amount: string }[];
  priceTableNote?: string;
  paymentSchedule?: { stage: string; percentage: string }[];
  priceSheet?: {
    villaNo: string;
    status: string;
    villaType: string;
    category: string;
    facing: string;
    landArea: string;
    superBuiltUpArea: string;
    basicCost: string;
    otherCharges: string;
    plc: string;
    totalBeforeGst: string;
    gst: string;
    grandTotal: string;
    exclusions: string;
    paymentSchedule: { stage: string; percentage: string; amount: string }[];
  };
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
  role: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ContactFormValues {
  fullName: string;
  phone: string;
  email: string;
  requirement: string;
  budget: string;
  location: string;
  message: string;
}
