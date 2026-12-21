import React from 'react';
import type { LegalSection } from '@/types/legal';

export const termsMeta = {
  title: 'Terms and Conditions',
  effectiveDate: '25 October 2026',
  lastUpdated: '25 October 2026',
};

export const termsSections: LegalSection[] = [
  {
    id: 'introduction',
    title: '1. Introduction and Acceptance',
    content: (
      <p>
        These Terms and Conditions (&ldquo;Terms&rdquo;) govern access to and use of https://www.ecobug.co.in, EcoBug&apos;s software, webtools, plant bank, landscape design tools, costing and estimation features, microclimate analysis tools, sustainability resources, subscriptions, content and related services provided by EcoBug Landscape Consultant Software LLP. By using the Services, you agree to these Terms and our Privacy Policy.
      </p>
    ),
  },
  {
    id: 'eligibility',
    title: '2. Eligibility and User Responsibility',
    content: (
      <p>
        You must have legal capacity to enter into a binding agreement, provide accurate account and billing information, protect your login credentials, and promptly notify EcoBug of suspected unauthorised access.
      </p>
    ),
  },
  {
    id: 'services',
    title: '3. Description of Services',
    content: (
      <p>
        EcoBug provides technology-assisted tools for landscape planning, plant selection, scheduling, costing/estimation, microclimate assessment, sustainability analysis, and 3D visualisation where released. Availability varies by plan and release stage; features marked &ldquo;Coming Soon&rdquo; may not yet be operational.
      </p>
    ),
  },
  {
    id: 'accounts',
    title: '4. Accounts and Access',
    content: (
      <p>
        Do not share, sell, transfer, or circumvent access/licensing controls on your account. EcoBug may suspend or restrict access where reasonably necessary to investigate fraud, security threats, unlawful activity, material breaches, or non-payment.
      </p>
    ),
  },
  {
    id: 'subscriptions',
    title: '5. Subscriptions, Free Trials and Pricing',
    content: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li><strong>Education Plan:</strong> Listed at ₹49 per month or ₹399 per year, with a one-month free trial.</li>
        <li><strong>Professional Plan:</strong> Listed at ₹49 per month or ₹399 per year, with a one-month free trial.</li>
        <li><strong>Studio Plan:</strong> Listed as &ldquo;Coming Soon&rdquo;.</li>
      </ul>
    ),
  },
  {
    id: 'trials-renewal',
    title: '6. Free Trials and Automatic Renewal',
    content: (
      <p>
        Checkout screens disclose trial duration, end date, post-trial charge, billing interval, and cancellation deadline. Cancelling before the renewal deadline generally stops future renewals while allowing access through the end of the paid period, unless stated otherwise.
      </p>
    ),
  },
  {
    id: 'payments',
    title: '7. Payments, Taxes and Transaction Records',
    content: (
      <p>
        Payments may be processed by third-party payment providers (such as Razorpay), and applicable taxes including GST are applied where legally chargeable.
      </p>
    ),
  },
  {
    id: 'cancellations-refunds',
    title: '8. Cancellations, Refunds and Consumer Rights',
    content: (
      <p>
        Cancellation generally stops future renewal charges but does not automatically refund a period already used. Refund requests may be sent to{' '}
        <a href="mailto:connect.ecobug@gmail.com?subject=Subscription%20Cancellation%20or%20Refund" className="text-emerald-700 underline underline-offset-2">
          connect.ecobug@gmail.com
        </a>{' '}
        with the subject <strong>&ldquo;Subscription Cancellation or Refund&rdquo;</strong>. Mandatory consumer rights remain unaffected.
      </p>
    ),
  },
  {
    id: 'ip',
    title: '9. Intellectual Property Owned by EcoBug',
    content: (
      <p>
        EcoBug or its licensors retain ownership of original software, source code, design assets, logos, branding, layouts, databases, and original materials.
      </p>
    ),
  },
  {
    id: 'licence',
    title: '10. Limited Licence to Users',
    content: (
      <p>
        Subject to these Terms and your subscription, EcoBug grants a limited, non-exclusive, non-transferable, revocable licence to use the Services. Reverse engineering, scraping, reselling, or bypassing controls is prohibited except where barred by law.
      </p>
    ),
  },
  {
    id: 'plant-bank',
    title: '11. Plant Bank and Third-Party Content',
    content: (
      <p>
        Plant Bank entries are reference materials and may include third-party content or licences. Copyright/IP notices can be sent to connect.ecobug@gmail.com with subject &ldquo;Intellectual Property Notice&rdquo;.
      </p>
    ),
  },
  {
    id: 'user-content',
    title: '12. User Content and Project Files',
    content: (
      <p>
        You retain rights in your uploaded project files and grant EcoBug a limited licence to host, process, and display them as needed to provide the Services. We do not claim automatic permission to publish private files as public marketing case studies.
      </p>
    ),
  },
  {
    id: 'landscape-verification',
    title: '13. Landscape Design, Plant Selection and Professional Verification',
    content: (
      <p>
        Outputs support—but do not replace—professional judgement. Independently verify climate, soil, toxicity, invasiveness, irrigation, utilities, and local approvals before implementation.
      </p>
    ),
  },
  {
    id: 'costing',
    title: '14. Costing, Estimation and Bills of Quantities',
    content: (
      <p>
        Estimates and BOQs are approximate and are not binding supplier quotes or audited cost plans. Verify quantities, rates, and specifications before procurement or tendering.
      </p>
    ),
  },
  {
    id: 'simulations',
    title: '15. Microclimate Analysis, Simulation and Sustainability',
    content: (
      <p>
        Microclimate, shade, irrigation, and 3D simulation outputs are indicative and not certified engineering or environmental approvals.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    title: '16. Acceptable Use',
    content: (
      <p>
        Do not use the Services unlawfully, upload malware, infringe rights, scrape protected content, misrepresent identity, or interfere with service security.
      </p>
    ),
  },
  {
    id: 'availability',
    title: '17. Availability, Maintenance and Updates',
    content: (
      <p>
        We work to keep Services available, though maintenance, updates, third-party outages, or force majeure events may cause interruptions.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: '18. Third-Party Services and Links',
    content: (
      <p>
        External links and third-party gateways operate under their own terms and availability.
      </p>
    ),
  },
  {
    id: 'disclaimers',
    title: '19. Disclaimers and Limitation of Warranties',
    content: (
      <p>
        Services are provided according to their stated scope and availability without unconditional guarantees of uninterrupted, error-free, or site-specific results, subject to non-waivable statutory rights.
      </p>
    ),
  },
  {
    id: 'liability',
    title: '20. Limitation of Liability',
    content: (
      <p>
        To the maximum extent permitted by law, EcoBug is not liable for indirect or consequential losses, and aggregate liability for a paid Service claim is capped at amounts paid for that Service in the preceding three months, excluding liability that cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: 'indemnity',
    title: '21. Indemnity',
    content: (
      <p>
        You agree to indemnify EcoBug against third-party claims arising from your unlawful use, IP infringement in submitted content, or material breach of these Terms, excluding losses caused by EcoBug&apos;s own fraud, wilful misconduct, or unlawful conduct.
      </p>
    ),
  },
  {
    id: 'termination',
    title: '22. Suspension and Termination',
    content: (
      <p>
        You may stop using Services at any time; EcoBug may suspend or terminate access for material breach, non-payment, fraud, security risks, or legal requirements.
      </p>
    ),
  },
  {
    id: 'copyright',
    title: '23. Copyright and Intellectual-Property Complaints',
    content: (
      <p>
        Send IP notices to connect.ecobug@gmail.com with subject &ldquo;Intellectual Property Notice&rdquo;, including work identification, ownership proof, and contact details.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '24. Changes to These Terms',
    content: (
      <p>
        Updated Terms take effect upon publication with a revised date; accrued rights and mandatory notices under law remain protected.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: '25. Governing Law and Dispute Resolution',
    content: (
      <p>
        Governed by the laws of India. Parties will attempt good-faith resolution via connect.ecobug@gmail.com; subject to mandatory statutory jurisdiction, competent courts at Bengaluru, Karnataka, may have jurisdiction.
      </p>
    ),
  },
  {
    id: 'severability',
    title: '26. Severability',
    content: (
      <p>
        If any provision is found invalid or unenforceable, it is limited or severed without invalidating the remaining Terms.
      </p>
    ),
  },
  {
    id: 'waiver',
    title: '27. No Waiver',
    content: (
      <p>
        Delay or failure to enforce a provision does not waive EcoBug&apos;s right to enforce it later.
      </p>
    ),
  },
  {
    id: 'entire-agreement',
    title: '28. Entire Agreement',
    content: (
      <p>
        These Terms, the Privacy Policy, and applicable offer-specific terms form the agreement governing your use of the Services.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '29. Contact Information',
    content: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li><strong>Entity:</strong> EcoBug Landscape Consultant Software LLP</li>
        <li><strong>Website:</strong> https://www.ecobug.co.in</li>
        <li><strong>Email:</strong> connect.ecobug@gmail.com</li>
        <li><strong>Registered Office:</strong> [Insert complete registered-office address]</li>
        <li><strong>LLPIN:</strong> [Insert LLP Identification Number]</li>
        <li><strong>Designated Contact:</strong> [Insert name/designation and contact details]</li>
      </ul>
    ),
  },
];