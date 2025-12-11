import fintechImg from "@assets/generated_images/dark_mode_fintech_dashboard_mockup.png";
import fashionImg from "@assets/generated_images/fashion_ecommerce_website_mockup.png";
import travelImg from "@assets/generated_images/travel_mobile_app_interface_mockup.png";
import aiImg from "@assets/generated_images/ai_analytics_platform_interface_mockup.png";

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  role: string;
  tools: string[];
  image: string;
  gallery: string[];
  year: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "fintech-dashboard",
    title: "Nova Financial",
    shortDescription: "Next-gen banking dashboard for professional traders.",
    fullDescription: "Nova Financial represents a paradigm shift in how institutional traders interact with market data. We stripped away the clutter found in traditional Bloomberg terminals and focused on data legibility, rapid execution, and visual calmness. The dark mode interface reduces eye strain during long trading sessions, while neon accents draw attention only to critical alerts.",
    role: "Lead Product Designer",
    tools: ["Figma", "React", "D3.js"],
    image: fintechImg,
    gallery: [fintechImg, fintechImg], // In a real app, these would be different views
    year: "2024",
    link: "https://example.com"
  },
  {
    id: "2",
    slug: "fashion-ecommerce",
    title: "VOGUE Edit",
    shortDescription: "Luxury editorial e-commerce experience.",
    fullDescription: "Merging content and commerce, the VOGUE Edit platform allows users to shop directly from editorial spreads. The design language borrows heavily from print media, with generous whitespace, high-contrast typography, and full-bleed imagery. The checkout process was redesigned to feel like an exclusive concierge service.",
    role: "UI/UX Designer",
    tools: ["Figma", "Shopify", "Tailwind"],
    image: fashionImg,
    gallery: [fashionImg, fashionImg],
    year: "2023",
    link: "https://example.com"
  },
  {
    id: "3",
    slug: "travel-app",
    title: "Wanderlust",
    shortDescription: "Social travel planning for the modern nomad.",
    fullDescription: "Wanderlust moves beyond simple booking to comprehensive trip curation. The interface relies on vibrant imagery and map-based discovery. We implemented a novel gesture-based interaction model for saving and sharing locations, making the planning process feel tactile and playful.",
    role: "Product Designer",
    tools: ["Sketch", "SwiftUI", "Protopie"],
    image: travelImg,
    gallery: [travelImg, travelImg],
    year: "2024",
    link: "https://example.com"
  },
  {
    id: "4",
    slug: "ai-analytics",
    title: "Nexus AI",
    shortDescription: "Enterprise data visualization platform.",
    fullDescription: "Nexus AI takes complex, high-dimensional data and renders it into actionable insights. The challenge was to create a visualization language that could handle millions of data points without overwhelming the user. We used a node-based graph interface that allows users to explore relationships in their data organically.",
    role: "Frontend Developer & Designer",
    tools: ["React", "Three.js", "WebGL"],
    image: aiImg,
    gallery: [aiImg, aiImg],
    year: "2023",
    link: "https://example.com"
  }
];
