import { ExternalLink, LayoutGrid, ShoppingBag, Truck } from "lucide-react";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const websiteUrl = portfolio.khunchi.website;

const features = [
  {
    title: "Fashion Collections & Product Discovery",
    description:
      "Explore traditional and contemporary clothing through organized collections, product search, detailed galleries, and size guides.",
    icon: <LayoutGrid />,
  },
  {
    title: "Personalized Shopping Experience",
    description:
      "Browse fashion products, save favourites to a wishlist, manage shopping carts, and access customer accounts.",
    icon: <ShoppingBag />,
  },
  {
    title: "Order Tracking & Nationwide Delivery",
    description:
      "Place Cash on Delivery orders, track shipments, and access delivery, return, and exchange information.",
    icon: <Truck />,
  },
  {
    title: "Explore Live Website",
    description:
      "Experience our fashion e-commerce project featuring Bangladeshi craftsmanship and modern online shopping.",
    icon: <ExternalLink />,
    link: websiteUrl,
    openInNewTab: true,
  },
];

const projectMetadata = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Khunchi",
  url: websiteUrl,
  genre: "Fashion and Lifestyle E-commerce Development",
  description:
    "An online clothing store showcasing traditional and contemporary Bangladeshi fashion, featured in the FinalTry Innovations portfolio for e-commerce website development in Bangladesh.",
};

export default function Khunchi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectMetadata).replace(/</g, "\\u003c"),
        }}
      />
      <WebProjectShowcase
        id={portfolio.khunchi.id}
        title="Khunchi (Traditional E-commerce Website)"
        description="A Modern E-commerce Platform for Traditional and Contemporary Bangladeshi Fashion."
        features={features}
        imageClassName="bg-[url('/assets/project/khunchi/website-preview.webp')]"
        imageAlt="Khunchi traditional and modern Bangladeshi fashion e-commerce website showcased by FinalTry Innovations."
      />
    </>
  );
}
