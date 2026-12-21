import Link from 'next/link';
import React from 'react';

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalDocumentProps {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  crossLinkLabel: string;
  crossLinkHref: string;
  sections: LegalSection[];
}

export default function LegalDocument({
  title,
  effectiveDate,
  lastUpdated,
  crossLinkLabel,
  crossLinkHref,
  sections,
}: LegalDocumentProps) {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:py-16 print:max-w-full print:p-0">
      <header className="mb-10 border-b border-gray-200 pb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          EcoBug Landscape Consultant Software LLP
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          {title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
          <span>
            <strong className="text-gray-900">Website:</strong>{' '}
            https://www.ecobug.co.in
          </span>
          <span>
            <strong className="text-gray-900">Effective Date:</strong>{' '}
            {effectiveDate}
          </span>
          <span>
            <strong className="text-gray-900">Last Updated:</strong>{' '}
            {lastUpdated}
          </span>
        </div>
        <p className="mt-3 text-sm text-gray-600 print:hidden">
          Read together with our{' '}
          <Link
            href={crossLinkHref}
            className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
          >
            {crossLinkLabel}
          </Link>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start print:hidden">
          <nav aria-label="Table of contents" className="space-y-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              On this page
            </p>
            <ul className="space-y-1.5 border-l border-gray-200 pl-3 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block py-0.5 text-gray-600 transition-colors hover:text-emerald-700"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-[72ch] space-y-10 text-gray-700">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {section.title}
              </h2>
              <div className="space-y-3 text-[15px] leading-relaxed">
                {section.content}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}