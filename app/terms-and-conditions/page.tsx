import LegalPage from "@/components/legal/LegalPage";
import { legalMetadata } from "@/lib/legal-seo";
import { termsSections } from "@/components/legal/terms-content";

export const metadata = legalMetadata("terms");

export default function TermsAndConditionsPage() {
  return <LegalPage documentKey="terms" sections={termsSections} />;
}
