// Frontend/pageComponents/PrivacyPolicy/PrivacyPolicyPage.tsx
import LegalDocument from '@/components/shared/LegalDocument';
import {
  privacyPolicyMeta,
  privacyPolicySections,
} from '@/data/legal/privacyPolicy';

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title={privacyPolicyMeta.title}
      effectiveDate={privacyPolicyMeta.effectiveDate}
      lastUpdated={privacyPolicyMeta.lastUpdated}
      crossLinkLabel="Terms and Conditions"
      crossLinkHref="/terms-and-conditions"
      sections={privacyPolicySections}
    />
  );
}