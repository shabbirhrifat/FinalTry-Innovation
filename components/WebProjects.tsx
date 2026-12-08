import {
  BookOpen,
  Search,
  ShieldCheck,
  ShoppingBag,
  SquareArrowOutUpRight,
  Truck,
  Users,
} from "lucide-react";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const WebProjects = () => {
  const islamicMarriageUsa = portfolio.islamicMarriageUsa;
  const islamicMarriageFeatures = [
    {
      title: "Browse Biodata Profiles",
      description: "Explore matrimonial profiles to find potential matches.",
      icon: <Users />,
    },
    {
      title: "Filter Your Search",
      description: "Narrow results by biodata type, marital status, or biodata number.",
      icon: <Search />,
    },
    {
      title: "Getting Started Guide",
      description: "Watch the platform's tutorial for an introduction to using the site.",
      icon: <BookOpen />,
    },
    {
      title: "Explore Live Website",
      description: "Visit Islamic Marriage USA and explore its matrimonial features.",
      icon: <SquareArrowOutUpRight />,
      link: islamicMarriageUsa.website,
    },
  ];

  const zinniaFeatures = [
    {
      title: "Explore Collections",
      description: "Browse sarees, salwar kameez, kurtis, menswear, and accessories",
      icon: <ShoppingBag />,
    },
    {
      title: "Track Your Order",
      description: "Real-time order tracking nationwide with order ID or phone number",
      icon: <Truck />,
    },
    {
      title: "Seamless Shopping",
      description: "User account management, wishlist, cart, and cash-on-delivery support",
      icon: <ShieldCheck />,
    },
    {
      title: "Explore Live Website",
      description: "Test and explore live Bangladeshi fashion storefront",
      icon: <SquareArrowOutUpRight />,
      link: "https://zinniabd.com",
    },
  ];

  return (
    <>
      <WebProjectShowcase
        id={islamicMarriageUsa.id}
        title={islamicMarriageUsa.name}
        description={islamicMarriageUsa.summary}
        features={islamicMarriageFeatures}
        deferBackground
        imageClassName="bg-[url('/assets/project/islamic-marriage-usa/website-preview.png')]"
        imageAlt={islamicMarriageUsa.preview.alt}
      />
      <WebProjectShowcase
        id="zinnia-bd"
        title="Zinnia BD (Lifestyle E-commerce Website)"
        description="An E-Commerce Storefront for Sarees, Kameez, Menswear & Accessories"
        features={zinniaFeatures}
        deferBackground
        imageClassName="bg-[url('/assets/project/zinnia-bd/website-preview.png')]"
        imageAlt="Zinnia BD online fashion store showcasing clothing collections"
      />
    </>
  );
};

export default WebProjects;
