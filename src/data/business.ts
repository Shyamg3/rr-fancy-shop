import type { BusinessData } from "@/types/business";

export const business: BusinessData = {
  business: {
    name: "RR Fancy Shop",
    tagline: "Lawspet's trusted fancy store since generations",
    description:
      "RR Fancy Shop on Lawspet Main Road brings together artificial jewellery, cosmetics, perfumes, makeup, toys, stationery, gifts and home essentials — for retail shoppers and wholesale buyers across Puducherry.",
    location: "Lawspet, Puducherry",
  },
  businessModel: {
    retail:
      "Walk in for curated picks, friendly guidance, and fair prices on every aisle.",
    wholesale:
      "Bulk orders for resellers, boutiques, and event planners across Puducherry.",
  },
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Welcome", href: "#welcome" },
    { label: "Categories", href: "#categories" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Location", href: "#location" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    badge: "Serving Puducherry Families",
    headline: "Everything You Need Under One Roof",
    subheadline:
      "Jewellery, Cosmetics, Gifts, Toys and Everyday Essentials in the heart of Lawspet, Puducherry.",
    ctaLabel: "Explore Categories",
    ctaHref: "#categories",
    locationLine: "No.1, Lawspet Main Road · Bharathi Nagar",
  },
  welcome: {
    title: "Welcome to RR Fancy Shop",
    subtitle: "Step inside Lawspet's favourite one-stop fancy store.",
    paragraphs: [
      "From glittering artificial jewellery and Lakme cosmetics to school stationery, toy cars, and gift articles — every aisle is stocked for families, students, and celebrations.",
      "Our shelves carry trusted brands like Banjara's, Fogg, Sugar Pop, and DOMS alongside everyday essentials at prices that respect your budget.",
      "Whether you visit for a single item or a wholesale order, you'll find the same warm service that has made us a neighbourhood name on Lawspet Main Road.",
    ],
  },
  categories: {
    title: "Shop by Category",
    subtitle:
      "Six departments, one address — browse the collections our customers love most.",
    items: [
      {
        id: "skincare",
        name: "Beauty & Skincare",
        description:
          "Lakme sunscreens, Banjara's face wash, rose water, Vicco creams and everyday skincare essentials.",
        imageKey: "skincare",
      },
      {
        id: "perfumes",
        name: "Perfumes & Deodorants",
        description:
          "Fogg, Envy, Eva, Body Street body sprays and fragrances for men and women.",
        imageKey: "perfumes",
      },
      {
        id: "makeup",
        name: "Makeup Collection",
        description:
          "Lipsticks, nail polish, foundation, eyeliner and makeup fixers from Sugar Pop, Milap, MARS and more.",
        imageKey: "makeup",
      },
      {
        id: "jewellery",
        name: "Fashion Jewellery",
        description:
          "Necklaces, earrings, bangles, chains and bridal sets in gold and silver tones.",
        imageKey: "jewellery",
      },
      {
        id: "toys",
        name: "Toys & Kids Collection",
        description:
          "Toy cars, teddy bears, helicopters, board games and educational toys for every age.",
        imageKey: "toys",
      },
      {
        id: "stationery",
        name: "Stationery",
        description:
          "Compass boxes, DOMS pens, school kits, notebooks and complete stationery supplies.",
        imageKey: "stationery",
      },
    ],
  },
  about: {
    title: "About RR Fancy Shop",
    subtitle: "Meet the team behind Lawspet's trusted fancy store.",
    paragraphs: [
      "RR Fancy Shop has been a fixture on Lawspet Main Road, serving Bharathi Nagar and families across Puducherry with genuine products and personal attention.",
      "Our proprietor personally guides customers through jewellery selections, gift hampers, and wholesale enquiries — ensuring you leave with exactly what you came for.",
    ],
    stats: [
      { label: "Departments", value: "6+" },
      { label: "Open Daily", value: "12 hrs" },
      { label: "Location", value: "Lawspet" },
    ],
  },
  owner: {
    name: "Mr. R. Munian",
    role: "Proprietor, RR Fancy Shop",
    bio: "With years of hands-on retail experience, Mr. Munian welcomes every customer at the counter — helping you compare jewellery, pick cosmetics, and find the perfect gift at honest prices.",
    highlights: [
      "Personal guidance at the store counter",
      "Trusted wholesale partnerships in Puducherry",
      "Fresh inventory across all departments",
    ],
  },
  whyChooseUs: {
    title: "Why Choose Us",
    subtitle: "The details that turn a quick visit into a store you return to.",
    items: [
      {
        id: "variety",
        title: "Unmatched Variety",
        description:
          "Jewellery, beauty, toys, stationery and gifts under one roof — save time on every trip.",
      },
      {
        id: "pricing",
        title: "Honest Pricing",
        description:
          "Retail-friendly rates with wholesale options for resellers and bulk buyers.",
      },
      {
        id: "service",
        title: "Personal Service",
        description:
          "Our team helps you compare, choose, and pack — especially for gifts and events.",
      },
      {
        id: "location",
        title: "Prime Location",
        description:
          "Easy access on Lawspet Main Road, Bharathi Nagar — open 10 AM to 10 PM daily.",
      },
    ],
  },
  gallery: {
    title: "Product Gallery",
    subtitle: "Real shelves, real brands — a look inside RR Fancy Shop.",
  },
  testimonials: {
    title: "What Customers Say",
    subtitle: "Real words from shoppers who trust RR Fancy Shop.",
    items: [
      {
        id: "t1",
        name: "Priya M.",
        location: "Lawspet",
        quote:
          "I buy all my festival jewellery here. Beautiful designs, friendly staff, and prices that make sense for families.",
        rating: 5,
      },
      {
        id: "t2",
        name: "Karthik S.",
        location: "Puducherry",
        quote:
          "Great place for gift articles and cosmetics. They helped me pick hampers for our office event — very professional.",
        rating: 5,
      },
      {
        id: "t3",
        name: "Anitha R.",
        location: "Bharathi Nagar",
        quote:
          "My kids love the toy section and I always find stationery for school. One stop shop, genuinely convenient.",
        rating: 5,
      },
    ],
  },
  location: {
    title: "Visit Us",
    subtitle: "Find us on Lawspet Main Road — open every day from 10 AM to 10 PM.",
  },
  contact: {
    title: "RR Fancy Shop",
    subtitle: "Lawspet Main Road, Puducherry — call, WhatsApp, or visit us today.",
    info: {
      phone: "+91 97914 30435",
      email: "rrfancyshop.lawspet@gmail.com",
      address: "No.1, Lawspet Main Road, Bharathi Nagar",
      city: "Puducherry - 605008",
      hours: "10:00 AM - 10:00 PM",
      whatsappNumber: "919791430435",
      whatsappMessage:
        "Hello RR Fancy Shop, I would like to know more about your products.",
      whatsappUrl: "https://wa.me/919791430435",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.0!2d79.808!3d11.94!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDU2JzI0LjAiTiA3OcKwNDgnMjguOCJF!5e0!3m2!1sen!2sin!4v1",
    },
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} RR Fancy Shop. All rights reserved.`,
    tagline: "Jewellery · Cosmetics · Gifts · Toys · Stationery · Wholesale & Retail",
  },
};
