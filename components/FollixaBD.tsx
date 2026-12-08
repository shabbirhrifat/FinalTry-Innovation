import { ExternalLink, LayoutTemplate, ShoppingCart, Tags } from "lucide-react";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const websiteUrl = portfolio.follixa.website;

const features = [
  {
    title: "Product-Focused Landing Page",
    description:
      "Showcase product features, ingredients, usage instructions, customer reviews, and frequently asked questions.",
    icon: <LayoutTemplate />,
  },
  {
    title: "Product Packages & Promotional Offers",
    description:
      "Present multiple product packages with pricing, discounts, and delivery offers to simplify purchase decisions.",
    icon: <Tags />,
  },
  {
    title: "Direct Ordering & Checkout",
    description:
      "Enable customers to select product quantities, submit delivery information, and place Cash on Delivery orders.",
    icon: <ShoppingCart />,
  },
  {
    title: "Explore Live Website",
    description:
      "Experience our product-focused e-commerce landing page with an integrated direct ordering system.",
    icon: <ExternalLink />,
    link: websiteUrl,
    openInNewTab: true,
  },
];

const projectMetadata = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Follixa BD",
  url: websiteUrl,
  genre: "Product Landing Page Development",
  description:
    "A single-product e-commerce website for hair care, with direct-to-consumer ordering and Cash on Delivery in Bangladesh. Featured in the FinalTry Innovations portfolio.",
};

export default function FollixaBD() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectMetadata).replace(/</g, "\\u003c"),
        }}
      />
      <WebProjectShowcase
        id={portfolio.follixa.id}
        title="Follixa BD (Product Landing Page)"
        description="A Conversion-Focused E-commerce Landing Page for Organic Hair Care Products."
        features={features}
        imageClassName="bg-[url('/assets/project/follixa-bd/website-preview.webp')]"
        imageAlt="Follixa BD hair care product landing page and e-commerce ordering website showcased by FinalTry Innovations."
      />
    </>
  );
}
