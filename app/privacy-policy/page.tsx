import LegalPage from "@/components/legal/LegalPage";
import { legalMetadata } from "@/lib/legal-seo";
import { privacySections } from "@/components/legal/privacy-content";

export const metadata = legalMetadata("privacy");

export default function PrivacyPolicyPage() {
  return <LegalPage documentKey="privacy" sections={privacySections} />;
}
