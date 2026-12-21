import type { Metadata } from 'next';
import TermsAndConditionsPage from '@/pageComponents/TermsAndConditions/TermsAndConditionsPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | EcoBug',
  description:
    'Terms and Conditions governing access to and use of EcoBug Landscape Consultant Software LLP websites, software, and subscriptions.',
  robots: { index: true, follow: true },
};

export default function RouteTermsAndConditionsPage() {
  return <TermsAndConditionsPage />;
}
