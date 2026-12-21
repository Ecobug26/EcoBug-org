import React from 'react';
import type { LegalSection } from '@/types/legal';

export const privacyPolicyMeta = {
  title: 'Privacy Policy',
  effectiveDate: '25 October 2026',
  lastUpdated: '25 October 2026',
};

export const privacyPolicySections: LegalSection[] = [
  {
    id: 'introduction',
    title: '1. Introduction',
    content: (
      <>
        <p>
          EcoBug Landscape Consultant Software LLP (&ldquo;EcoBug&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) respects the privacy of individuals who visit our website, use our software, access our plant bank, subscribe to our services, communicate with us, or otherwise interact with our business.
        </p>
        <p>
          This Privacy Policy explains how we collect, receive, use, store, disclose, protect, retain and delete personal data in connection with our website, software, digital tools, communications, subscriptions and related services (collectively, the &ldquo;Services&rdquo;).
        </p>
        <p>
          This Policy is intended to operate in accordance with applicable Indian law, including the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), the Digital Personal Data Protection Rules, 2025, to the extent applicable and in force, the Information Technology Act, 2000, applicable rules and other relevant legal requirements.
        </p>
        <p>This Policy must be read together with our Terms and Conditions.</p>
      </>
    ),
  },
  {
    id: 'identity-and-contact',
    title: '2. Identity and Contact Details',
    content: (
      <>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Entity:</strong> EcoBug Landscape Consultant Software LLP</li>
          <li><strong>Website:</strong> https://www.ecobug.co.in</li>
          <li><strong>General Contact Email:</strong> connect.ecobug@gmail.com</li>
          <li><strong>Registered Office:</strong> [Insert complete registered-office address]</li>
          <li><strong>LLPIN:</strong> [Insert LLP Identification Number]</li>
          <li><strong>Privacy and Grievance Contact:</strong> [Insert designated person&apos;s name/designation and contact details]</li>
        </ul>
        <p>
          For the purposes of applicable data-protection law, EcoBug will act as the relevant Data Fiduciary or other legally applicable entity in relation to personal data it determines the purposes and means of processing.
        </p>
      </>
    ),
  },
  {
    id: 'scope',
    title: '3. Scope',
    content: (
      <>
        <p>This Policy applies to personal data processed in connection with:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Our public website and its pages, including Home, About, Blog, Webtool, Plant Bank, Buy and Contact.</li>
          <li>User accounts, registration and authentication, where available.</li>
          <li>The Education, Professional and Studio plans, where offered.</li>
          <li>Plant databases, landscape design tools, costing and estimation tools, microclimate analysis, sustainability tools and other digital features.</li>
          <li>Customer enquiries, support requests, feedback, complaints and business correspondence.</li>
          <li>Marketing communications, where permitted by law.</li>
          <li>Recruitment or professional enquiries submitted through our digital channels, where applicable.</li>
        </ul>
        <p>
          This Policy does not replace the privacy notices of third-party websites, payment providers, hosting providers, social-media platforms or other external services.
        </p>
      </>
    ),
  },
  {
    id: 'personal-data',
    title: '4. Personal Data We May Collect',
    content: (
      <>
        <p><strong>4.1 Information provided directly by you</strong></p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Name and contact details.</li>
          <li>Email address and telephone number, if supplied.</li>
          <li>Enquiry subject and message submitted through the Contact page.</li>
          <li>Account credentials or authentication information, where registration is available.</li>
          <li>Subscription, plan, purchase and transaction references.</li>
          <li>Support correspondence, feedback, complaints and communications.</li>
          <li>Information voluntarily provided when requesting demonstrations, collaborations or professional services.</li>
        </ul>
        <p>
          Please do not submit passwords, payment-card security codes, government identification numbers, confidential client documents or other sensitive information through general enquiry forms unless a specific, secure process has been expressly provided for that purpose.
        </p>
        <p><strong>4.2 Account and usage information</strong></p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Login, authentication and account-status information.</li>
          <li>Features accessed, usage events and service preferences.</li>
          <li>Subscription status, renewal information and transaction history.</li>
          <li>Technical logs, error reports and diagnostic information.</li>
          <li>Saved projects, site information, design files, plant selections, schedules, estimates and other inputs submitted to the software.</li>
        </ul>
        <p>
          Users should avoid uploading personal data about third parties unless they have the lawful authority and necessary permissions to do so.
        </p>
        <p><strong>4.3 Technical information</strong></p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Internet Protocol (IP) address.</li>
          <li>Browser type, device type and operating system.</li>
          <li>Approximate location derived from technical information, where available.</li>
          <li>Pages visited, referring pages and timestamps.</li>
          <li>Session information, cookie identifiers and diagnostic logs.</li>
          <li>Security events and information used to detect misuse or unauthorised access.</li>
        </ul>
        <p><strong>4.4 Payment information</strong></p>
        <p>
          Where payments are accepted, transactions may be processed through a third-party payment service provider. EcoBug may receive payment status, transaction identifiers, subscription details, billing information and limited payment-method information, without intending to collect or store full payment-card credentials or card security codes on our own systems.
        </p>
        <p><strong>4.5 Information from third parties</strong></p>
        <p>
          We may receive information from authorised payment providers, hosting providers, authentication services, analytics services, business partners or other service providers where necessary to deliver, secure or administer the Services.
        </p>
      </>
    ),
  },
  {
    id: 'purposes',
    title: '5. Purposes for Which We Process Personal Data',
    content: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li><strong>Providing Services:</strong> To operate the website, create and manage accounts, provide access to software tools and deliver requested features.</li>
        <li><strong>Customer Support:</strong> To respond to enquiries, complaints, technical issues and requests.</li>
        <li><strong>Subscriptions and Payments:</strong> To administer free trials, paid plans, billing, renewal, cancellation, payment verification and refunds where applicable.</li>
        <li><strong>Service Improvement:</strong> To diagnose errors, evaluate usage, improve functionality and develop new features.</li>
        <li><strong>Security:</strong> To prevent fraud, abuse, unauthorised access, cyberattacks and violations of our Terms and Conditions.</li>
        <li><strong>Communications:</strong> To send service announcements, account notices, policy updates and other relevant communications.</li>
        <li><strong>Marketing:</strong> To send promotional communications where permitted by law and, where required, with appropriate consent.</li>
        <li><strong>Legal Compliance:</strong> To meet applicable legal obligations, respond to lawful requests and establish, exercise or defend legal claims.</li>
        <li><strong>Business Administration:</strong> To maintain appropriate records, manage operations and enforce contractual rights.</li>
        <li><strong>User-Requested Functions:</strong> To process project files, landscape inputs, plant selections, estimates and other data necessary for features expressly requested by the user.</li>
      </ul>
    ),
  },
  {
    id: 'notice-consent',
    title: '6. Notice, Consent and Lawful Processing',
    content: (
      <p>
        Where consent is the applicable basis for processing, EcoBug will seek consent in accordance with the law, including through a clear notice explaining the personal data involved and the purposes for which it will be processed. Individuals may withdraw consent through the mechanism made available by EcoBug, and we will not rely on blanket acceptance of this Policy to justify processing that requires separate, specific consent.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: '7. Cookies and Similar Technologies',
    content: (
      <>
        <p>
          Our website or third-party services integrated with it may use cookies, session identifiers, local storage or similar technologies to maintain sessions, remember preferences, protect accounts, understand website performance where analytics are enabled, and support disclosed functions.
        </p>
        <p>
          Where required, we will provide appropriate notices and obtain consent before using non-essential cookies. Users may also manage cookies through their browser settings.
        </p>
      </>
    ),
  },
  {
    id: 'disclosure',
    title: '8. Disclosure and Sharing of Personal Data',
    content: (
      <p>
        We do not sell personal data to advertisers as a business practice. Where necessary and legally permitted, we may disclose personal data to service providers (8.1), payment and subscription providers (8.2), professional advisers (8.3), courts/regulators/law-enforcement authorities (8.4), in business transactions such as mergers or restructuring (8.5), or with your direction or consent (8.6).
      </p>
    ),
  },
  {
    id: 'third-party-websites',
    title: '9. Third-Party Websites and Embedded Services',
    content: (
      <p>
        Links to external websites, social-media platforms, payment gateways, or third-party services are governed by their own terms and privacy policies. EcoBug does not control independent third-party privacy practices.
      </p>
    ),
  },
  {
    id: 'retention',
    title: '10. Data Retention',
    content: (
      <p>
        EcoBug retains personal data only as long as reasonably necessary for the disclosed purpose, providing Services, legal/accounting requirements, dispute resolution, security, or backup lifecycles, and then deletes or de-identifies it.
      </p>
    ),
  },
  {
    id: 'security',
    title: '11. Data Security',
    content: (
      <p>
        We apply reasonable technical and organisational safeguards (access controls, authentication, encryption where appropriate, hosting configurations, backups, updates, and monitoring). In the event of a personal data breach, we will investigate, contain, remediate, and notify affected individuals and authorities where required by law.
      </p>
    ),
  },
  {
    id: 'cross-border',
    title: '12. Cross-Border Processing',
    content: (
      <p>
        Some service providers may process or store data outside India. Where cross-border processing occurs, EcoBug assesses and complies with applicable Indian legal requirements, restrictions, and contractual safeguards.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: '13. Your Rights and Requests',
    content: (
      <>
        <p>
          Subject to applicable law, you may request information about processed personal data, correction or completion, erasure where legally applicable, withdrawal of consent, or raise grievances by emailing{' '}
          <a href="mailto:connect.ecobug@gmail.com?subject=Privacy%20Request" className="text-emerald-700 underline underline-offset-2">
            connect.ecobug@gmail.com
          </a>{' '}
          with the subject line <strong>&ldquo;Privacy Request&rdquo;</strong>.
        </p>
        <p>
          Please do not send passwords or unnecessary identity documents in an ordinary email.
        </p>
      </>
    ),
  },
  {
    id: 'childrens-data',
    title: '14. Children&apos;s Data',
    content: (
      <p>
        EcoBug&apos;s services are intended for individuals who can lawfully use them under applicable law. Where DPDP Act provisions for children apply, we comply with age-related consent, processing, and restriction rules.
      </p>
    ),
  },
  {
    id: 'marketing',
    title: '15. Direct Marketing and Communications',
    content: (
      <p>
        We may send essential account, subscription, security, and legal notices. Promotional communications follow applicable law and consent rules, with opt-out/unsubscribe options where offered.
      </p>
    ),
  },
  {
    id: 'grievance',
    title: '16. Grievance Redressal',
    content: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li><strong>Privacy and Grievance Contact:</strong> [Insert designated person&apos;s name/designation]</li>
        <li><strong>Email:</strong> connect.ecobug@gmail.com</li>
        <li><strong>Postal Address:</strong> [Insert registered-office address]</li>
        <li><strong>Subject Line:</strong> Privacy Grievance — EcoBug</li>
      </ul>
    ),
  },
  {
    id: 'changes',
    title: '17. Changes to This Policy',
    content: (
      <p>
        Revised versions are published on our website with an updated &ldquo;Last Updated&rdquo; date. Material changes requiring additional notice or consent will follow applicable law.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: '18. Governing Law',
    content: (
      <p>
        This Policy is governed by the laws of India, subject to mandatory data-protection requirements and non-waivable legal rights.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '19. Contact',
    content: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li><strong>Entity:</strong> EcoBug Landscape Consultant Software LLP</li>
        <li><strong>Email:</strong> connect.ecobug@gmail.com</li>
        <li><strong>Website:</strong> https://www.ecobug.co.in</li>
        <li><strong>Registered Office:</strong> [Insert complete registered-office address]</li>
        <li><strong>LLPIN:</strong> [Insert LLP Identification Number]</li>
      </ul>
    ),
  },
];