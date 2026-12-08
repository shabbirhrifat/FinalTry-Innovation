import { ExternalLink, PackageCheck, Shirt, ShoppingCart } from "lucide-react";
import { organizationId } from "@/lib/site";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const websiteUrl = portfolio.river.website;

const features = [
  {
    title: "Product Catalog & Collections",
    description:
      "Explore organized fashion collections with product details, pricing, images, and available variants.",
    icon: <Shirt />,
  },
  {
    title: "Seamless Shopping Experience",
    description:
      "Shop effortlessly with product search, wishlist, shopping cart, and a streamlined checkout experience.",
    icon: <ShoppingCart />,
  },
  {
    title: "Order Tracking & Customer Support",
    description:
      "Access customer accounts, track orders, and find delivery, payment, return, and exchange information.",
    icon: <PackageCheck />,
  },
  {
    title: "Explore Live Website",
    description:
      "Experience our fashion e-commerce website and explore its online shopping features.",
    icon: <ExternalLink />,
    link: websiteUrl,
    openInNewTab: true,
  },
];

const projectMetadata = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "River Clothing BD",
  url: websiteUrl,
  genre: "E-commerce Website Development",
  description:
    "An online clothing store developed by FinalTry Innovations for a fashion and retail client in Bangladesh.",
  creator: { "@id": organizationId },
};

export default function RiverClothingBD({ homepagePreview = false }: { homepagePreview?: boolean } = {}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectMetadata).replace(/</g, "\\u003c"),
        }}
      />
      <WebProjectShowcase
        homepagePreview={homepagePreview}
        id={portfolio.river.id}
        title="River Clothing BD (Fashion E-commerce Website)"
        description="A Modern E-commerce Platform for Fashion, Clothing and Seamless Online Shopping."
        features={features}
        imageClassName="bg-[url('/assets/project/river-clothing-bd/website-preview.webp')]"
        imageAlt="River Clothing BD fashion e-commerce website developed by FinalTry Innovations."
      />
    </>
  );
}
