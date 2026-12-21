// Frontend/pageComponents/TermsAndConditions/TermsAndConditionsPage.tsx
import LegalDocument from '@/components/shared/LegalDocument';
import { termsMeta, termsSections } from '@/data/legal/termsAndConditions';

export default function TermsAndConditionsPage() {
  return (
    <LegalDocument
      title={termsMeta.title}
      effectiveDate={termsMeta.effectiveDate}
      lastUpdated={termsMeta.lastUpdated}
      crossLinkLabel="Privacy Policy"
      crossLinkHref="/privacy-policy"
      sections={termsSections}
    />
  );
}