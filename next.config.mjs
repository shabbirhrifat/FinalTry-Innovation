const projectAssetPath = "/assets/project";
const legacyProjectAssets = {
  "first.png": "zacai/screen-center.png",
  "second.png": "zacai/screen-left.png",
  "third.png": "zacai/screen-right.png",
  "follixa-bd-product-landing-page.webp": "follixa-bd/website-preview.webp",
  "follixabd.png": "follixa-bd/website-preview-original.png",
  "islamic_marriage_usa.png": "islamic-marriage-usa/website-preview.png",
  "jobresultbd.png": "job-result-bd/website-preview.png",
  "khunchi-fashion-ecommerce-website.webp": "khunchi/website-preview.webp",
  "khunchi.png": "khunchi/website-preview-original.png",
  "river-clothing-bd-ecommerce-website.webp": "river-clothing-bd/website-preview.webp",
  "river_clothing.png": "river-clothing-bd/website-preview-original.png",
  "Shebalipi_01_Prescription_Scan.png": "shebalipi/prescription-scan.png",
  "Shebalipi_02_Today.png": "shebalipi/today.png",
  "Shebalipi_03_Settings.png": "shebalipi/settings.png",
  "Smart_Contractor_01_Home.png": "smart-contractor/home.png",
  "Smart_Contractor_02_Jobs.png": "smart-contractor/jobs.png",
  "Smart_Contractor_03_Attendance.png": "smart-contractor/attendance.png",
  "zinniabd.png": "zinnia-bd/website-preview.png",
  "zinniabd.webp": "zinnia-bd/website-preview.webp",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useTypeScriptCli: true,
  },
  async redirects() {
    return Object.entries(legacyProjectAssets).map(([oldName, newPath]) => ({
      source: `${projectAssetPath}/${oldName}`,
      destination: `${projectAssetPath}/${newPath}`,
      permanent: false,
    }));
  },
  async rewrites() {
    return [
      { source: "/companyLogo.svg", destination: "/assets/brand/companyLogo.svg" },
      { source: "/finaltryinnovations.png", destination: "/assets/brand/finaltryinnovations.png" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Content-Type-Options", value: "nosniff" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
