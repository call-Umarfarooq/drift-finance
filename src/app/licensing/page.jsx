// src/app/licensing/page.jsx
import React from 'react';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';

export const metadata = {
  title: "Licensing & State Disclosures",
  description: "Licensing and state disclosures for Drift Financial LLC, NMLS #2822905. View our state licenses, fair lending statement and complaint contacts. Equal Housing Lender.",
};

const NMLS_URL = "https://nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/2822905";

// State licenses. States with more than one license list them in `licenses`.
const stateLicenses = [
  { state: "Alabama", licenses: [{ type: "Consumer Credit License", number: "2822905" }] },
  { state: "Arkansas", licenses: [{ type: "Combination Mortgage Banker-Broker-Servicer License", number: "2822905" }] },
  { state: "California", licenses: [{ type: "DFPI – Financing Law License", number: "60DBO-217927" }] },
  { state: "Colorado", licenses: [{ type: "Mortgage Company Registration" }] },
  { state: "Florida", licenses: [{ type: "Mortgage Lender License", number: "MLD2820" }] },
  { state: "Georgia", licenses: [{ type: "Mortgage Lender License", number: "2822905" }] },
  { state: "Illinois", licenses: [{ type: "Residential Mortgage License", number: "MB.6850362" }] },
  {
    state: "Michigan",
    licenses: [
      { type: "1st Mortgage Broker/Lender License", number: "FL0027211" },
      { type: "2nd Mortgage Broker/Lender Registrant", number: "SR0027212" },
    ],
  },
  { state: "Minnesota", licenses: [{ type: "Residential Mortgage Originator License", number: "MN-MO-2822905" }] },
  { state: "Mississippi", licenses: [{ type: "Mortgage Lender License", number: "2822905" }] },
  { state: "Ohio", licenses: [{ type: "Residential Mortgage Lending Act Certificate of Registration", number: "RM.805609.000" }] },
  { state: "Oklahoma", licenses: [{ type: "Mortgage Lender License", number: "ML018192" }] },
  { state: "Pennsylvania", licenses: [{ type: "Mortgage Lender License", number: "121535" }] },
  { state: "South Carolina", licenses: [{ type: "DCA – Mortgage Broker License" }] },
  { state: "Texas", licenses: [{ type: "SML – Mortgage Company License" }] },
];

// Small inline icons, colored with the brand gold (replaces emoji icons)
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-P2-Gold shrink-0" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-P2-Gold shrink-0" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-P2-Gold shrink-0" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);
// Equal Housing house symbol
const EqualHousingIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 5 4 20h5v22h30V20h5L24 5z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <rect x="16" y="24" width="16" height="3.5" fill="currentColor" />
    <rect x="16" y="31" width="16" height="3.5" fill="currentColor" />
  </svg>
);

// Reusable section heading, matching the legal pages
const SectionHeading = ({ children }) => (
  <h2 className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 flex items-center gap-3">
    <span className="w-1.5 h-6 lg:h-7 rounded-full bg-P2-Gold shrink-0" aria-hidden="true" />
    {children}
  </h2>
);

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-P2-Gold font-semibold hover:underline break-words">
    {children}
  </a>
);

export default function LicensingPage() {
  return (
    <main className="w-full min-h-screen bg-neutral-50 font-inter">
      <TopBar />

      {/* Hero Section */}
      <section className="w-full bg-P1-Navy rounded-b-3xl lg:rounded-b-[40px] pb-16 lg:pb-24 flex justify-center">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="w-full mt-2 lg:mt-4">
            <Header darkMode />
          </div>

          <div className="w-full flex flex-col items-center gap-5 lg:gap-6 px-6 lg:px-10 mt-10 lg:mt-16 text-center">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-neutral-300 text-xs lg:text-sm font-semibold">
              <Link href="/" className="hover:text-P2-Gold transition-colors">Home</Link>
              <span className="mx-2 text-P2-Gold">»</span>
              <span className="text-white">Licensing</span>
            </nav>

            {/* Heading */}
            <h1 className="text-white text-3xl lg:text-6xl font-semibold font-inter capitalize leading-tight">
              <span className="text-P2-Gold font-playfair italic font-normal">Licensing</span>
            </h1>

            <p className="text-P2-Gold text-xs lg:text-base font-semibold font-inter uppercase tracking-widest">
              Licensing &amp; State Disclosures
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-12 lg:py-20 flex justify-center px-6 lg:px-10">
        <article className="w-full max-w-[960px] bg-white border border-neutral-200 rounded-3xl p-6 lg:p-12 shadow-sm flex flex-col gap-10">

          {/* Intro & Company Details */}
          <section id="company" className="flex flex-col gap-4 scroll-mt-6">
            <p className="text-P2-Gold text-xs lg:text-sm font-semibold uppercase tracking-widest">
              Drift Financial LLC
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              Drift Financial LLC is a mortgage brokerage providing residential mortgage financing solutions to consumers in multiple states. Our company is committed to conducting business in accordance with applicable federal and state laws, regulations, and licensing requirements.
            </p>

            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              <strong className="text-neutral-800">Company Name:</strong> Drift Financial LLC<br />
              <strong className="text-neutral-800">Company NMLS ID:</strong> 2822905<br />
              <strong className="text-neutral-800">Principal Office:</strong> 209 W. Sixth St., Royal Oak, MI 48067
            </p>

            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              <strong className="text-neutral-800">NMLS Consumer Access:</strong>{" "}
              <ExternalLink href={NMLS_URL}>{NMLS_URL}</ExternalLink>
            </p>
          </section>

          {/* Equal Housing Lender & Fair Lending */}
          <section id="equal-housing" className="flex flex-col gap-4 scroll-mt-6">
            <SectionHeading>Equal Housing Lender &amp; Fair Lending Statement</SectionHeading>
            <p className="text-neutral-800 text-sm lg:text-base font-semibold leading-relaxed">
              Drift Financial LLC is an Equal Housing Lender.
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              As prohibited by federal law, we do not engage in business practices that discriminate based on race, color, religion, national origin, sex, marital status, age (provided you have the capacity to enter into a binding contract), because all or part of your income may be derived from any public assistance program, or because you have, in good faith, exercised any right under the Consumer Credit Protection Act.
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              Drift Financial LLC conducts business in accordance with applicable federal and state fair lending and consumer protection laws, including the Equal Credit Opportunity Act (ECOA), Truth in Lending Act (TILA), Real Estate Settlement Procedures Act (RESPA), Fair Credit Reporting Act (FCRA), Gramm-Leach-Bliley Act (GLBA), and Fair Housing Act (FHA), as applicable.
            </p>
          </section>

          {/* No Government Affiliation */}
          <section id="no-government-affiliation" className="flex flex-col gap-4 scroll-mt-6">
            <SectionHeading>No Government Affiliation</SectionHeading>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              Drift Financial LLC is an independent mortgage brokerage and is not a government agency. Participation in government-backed mortgage programs does not constitute an endorsement by any federal or state government agency.
            </p>
          </section>

          {/* Fair Lending Complaints */}
          <section id="fair-lending-complaints" className="flex flex-col gap-4 scroll-mt-6">
            <SectionHeading>Fair Lending Complaints</SectionHeading>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              The federal agency that administers compliance with federal fair lending laws is:
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              <strong className="text-neutral-800">Federal Trade Commission</strong><br />
              Equal Credit Opportunity<br />
              Washington, DC 20580
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              Consumers may also contact the Consumer Financial Protection Bureau (CFPB) regarding mortgage lending concerns:
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              <strong className="text-neutral-800">Consumer Financial Protection Bureau</strong><br />
              Website: <ExternalLink href="https://www.consumerfinance.gov/complaint/">consumerfinance.gov/complaint</ExternalLink><br />
              Phone: <a href="tel:8554112372" className="text-P2-Gold font-semibold hover:underline">(855) 411-2372</a>
            </p>
          </section>

          {/* State Licensing Disclosures */}
          <section id="state-licensing" className="flex flex-col gap-4 scroll-mt-6">
            <SectionHeading>State Licensing Disclosures</SectionHeading>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              Drift Financial LLC is licensed or authorized to conduct mortgage business in the states identified below, subject to applicable state licensing requirements and the specific activities authorized under each license.
            </p>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              For complete and current licensing information, including license numbers, license types, and regulatory status, please visit our official NMLS Consumer Access record:{" "}
              <ExternalLink href={NMLS_URL}>Drift Financial LLC – NMLS #2822905</ExternalLink>
            </p>

            <h3 className="text-P1-Navy text-base lg:text-lg font-bold uppercase tracking-wider mt-4">
              State Licensing Information
            </h3>
            <ul className="flex flex-col divide-y divide-neutral-100 border-y border-neutral-100">
              {stateLicenses.map(({ state, licenses }) => (
                <li key={state} className="py-3 lg:py-4 text-sm lg:text-base leading-relaxed">
                  {licenses.length === 1 ? (
                    <p className="text-neutral-600">
                      <strong className="text-P1-Navy">{state}</strong>
                      {" – "}{licenses[0].type}
                      {licenses[0].number && (
                        <> – <span className="text-neutral-500">License/Registration #:</span> <span className="font-semibold text-neutral-800">{licenses[0].number}</span></>
                      )}
                    </p>
                  ) : (
                    <>
                      <strong className="text-P1-Navy">{state}</strong>
                      <ul className="mt-1.5 pl-5 list-disc marker:text-P2-Gold flex flex-col gap-1 text-neutral-600">
                        {licenses.map((license) => (
                          <li key={license.type}>
                            {license.type}
                            {license.number && (
                              <> – <span className="text-neutral-500">License/Registration #:</span> <span className="font-semibold text-neutral-800">{license.number}</span></>
                            )}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Contact */}
          <section id="contact" className="flex flex-col gap-4 scroll-mt-6">
            <SectionHeading>Licensing Questions</SectionHeading>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
              For questions regarding Drift Financial LLC&apos;s licensing or regulatory status, please contact us:
            </p>

            <div className="bg-gradient-to-br from-P1-Navy to-neutral-900 text-white rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-md relative overflow-hidden mt-2">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
              <div className="flex flex-col gap-4">
                <h4 className="text-P2-Gold text-base lg:text-lg font-bold tracking-wider uppercase">
                  Drift Financial LLC
                </h4>
                <div className="flex flex-col gap-3 text-neutral-300 text-xs lg:text-sm">
                  <div className="flex items-start gap-2.5">
                    <PinIcon />
                    <span>209 W. Sixth St.<br />Royal Oak, MI 48067</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <PhoneIcon />
                    <a href="tel:888-338-5504" className="hover:underline text-white font-semibold">888-338-5504</a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MailIcon />
                    <a href="mailto:drift@driftfinancial.com" className="hover:underline text-white font-semibold">drift@driftfinancial.com</a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:text-center text-white">
                <EqualHousingIcon className="w-12 h-12 text-white" />
                <div className="flex flex-col text-[11px] lg:text-xs font-semibold uppercase tracking-wider leading-snug">
                  <span>Equal Housing Lender</span>
                  <span className="text-P2-Gold">NMLS ID 2822905</span>
                </div>
              </div>
            </div>
          </section>

        </article>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}