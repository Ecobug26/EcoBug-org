import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/pageComponents/PrivacyPolicy/PrivacyPolicyPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | EcoBug',
  description:
    'How EcoBug Landscape Consultant Software LLP collects, uses, stores, protects, and deletes personal data.',
  robots: { index: true, follow: true },
};

export default function RoutePrivacyPolicyPage() {
  return <PrivacyPolicyPage />;
}