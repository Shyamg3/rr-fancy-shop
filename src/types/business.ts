export type NavLink = {
  label: string;
  href: string;
};

export type CategoryImageKey =
  | "skincare"
  | "perfumes"
  | "makeup"
  | "jewellery"
  | "toys"
  | "stationery";

export type Category = {
  id: string;
  name: string;
  description: string;
  imageKey: CategoryImageKey;
};

export type OwnerProfile = {
  name: string;
  role: string;
  bio: string;
  highlights: string[];
};

export type WhyChooseUsItem = {
  id: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
};

export type ContactInfo = {
  phone: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappUrl: string;
  mapEmbedUrl: string;
};

export type BusinessModel = {
  retail: string;
  wholesale: string;
};

export type BusinessData = {
  business: {
    name: string;
    tagline: string;
    description: string;
    location: string;
  };
  businessModel: BusinessModel;
  navLinks: NavLink[];
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
    locationLine: string;
  };
  welcome: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  categories: {
    title: string;
    subtitle: string;
    items: Category[];
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    stats: { label: string; value: string }[];
  };
  owner: OwnerProfile;
  whyChooseUs: {
    title: string;
    subtitle: string;
    items: WhyChooseUsItem[];
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  location: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    info: ContactInfo;
  };
  footer: {
    copyright: string;
    tagline: string;
  };
};
