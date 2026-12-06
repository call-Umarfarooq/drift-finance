import React from 'react';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';

export const metadata = {
  title: "Licensing",
  description: "Licensing information for Drift Financial LLC, NMLS #2822905. View our state licenses on NMLS Consumer Access. Equal Housing Lender.",
};

const NMLS_URL = "https://nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/2822905";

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

          <div className="w-full flex flex-col items-center gap-6 lg:gap-8 px-6 lg:px-10 mt-10 lg:mt-16 text-center">
            {/* Badge */}
            <div className="px-4 py-1.5 lg:px-6 lg:py-2.5 rounded-[80px] outline outline-1 outline-offset-[-1px] outline-P2-Gold inline-flex justify-center items-center">
              <span className="text-center text-white text-[10px] lg:text-sm font-semibold tracking-wider uppercase font-inter leading-none">
                Drift Financial · Legal
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-white text-3xl lg:text-6xl font-semibold font-inter capitalize leading-tight">
              Our <span className="text-P2-Gold font-playfair italic font-normal">Licensing</span>
            </h1>

            {/* Subline */}
            <p className="text-P2-Gold text-xs lg:text-base font-semibold font-inter uppercase tracking-widest mt-2">
              NMLS #2822905 · Equal Housing Lender
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full py-12 lg:py-20 flex justify-center px-6 lg:px-10">
        <article className="w-full max-w-[960px] bg-white border border-neutral-200 rounded-3xl p-6 lg:p-12 shadow-sm flex flex-col gap-10">

          {/* Company Information */}
          <section id="company-information" className="flex flex-col gap-4 scroll-mt-6">
            <h2 className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 flex items-center gap-3">
              <span className="text-P2-Gold font-mono text-base lg:text-lg">01.</span> Company Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-5 flex flex-col gap-1">
                <span className="text-neutral-500 text-[11px] lg:text-xs font-semibold uppercase tracking-wider">
                  Legal Name
                </span>
                <span className="text-P1-Navy text-base lg:text-lg font-bold">
                  Drift Financial LLC
                </span>
              </div>

              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-5 flex flex-col gap-1">
                <span className="text-neutral-500 text-[11px] lg:text-xs font-semibold uppercase tracking-wider">
                  Company NMLS ID
                </span>
                <span className="text-P1-Navy text-base lg:text-lg font-bold">
                  #2822905
                </span>
              </div>
            </div>
          </section>

          {/* State Licenses */}
          <section id="state-licenses" className="flex flex-col gap-4 scroll-mt-6">
            <h2 className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 flex items-center gap-3">
              <span className="text-P2-Gold font-mono text-base lg:text-lg">02.</span> State Licenses
            </h2>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed text-justify">
              A complete and current list of the states in which Drift Financial LLC is licensed, including license numbers and status, is available through the Nationwide Multistate Licensing System (NMLS) Consumer Access website.
            </p>

            <div className="bg-P2-Gold/10 border border-P2-Gold/20 rounded-2xl p-5 lg:p-6 mt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="text-2xl select-none">🔎</div>
                <div className="flex flex-col gap-1">
                  <h4 className="text-P1-Navy text-sm lg:text-base font-bold uppercase tracking-wider">
                    NMLS Consumer Access
                  </h4>
                  <p className="text-neutral-700 text-xs lg:text-sm font-semibold leading-relaxed">
                    Verify our licenses by state.
                  </p>
                </div>
              </div>
              <a
                href={NMLS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-P1-Navy text-white text-xs lg:text-sm font-semibold whitespace-nowrap hover:bg-P2-Gold transition-colors"
              >
                View Our Licenses
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </a>
            </div>
          </section>

          {/* Equal Housing Lender */}
          <section id="equal-housing-lender" className="flex flex-col gap-4 scroll-mt-6">
            <h2 className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 flex items-center gap-3">
              <span className="text-P2-Gold font-mono text-base lg:text-lg">03.</span> Equal Housing Lender
            </h2>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed text-justify">
              Drift Financial LLC is an Equal Housing Lender. As prohibited by federal law, we do not engage in business practices that discriminate based on race, color, religion, national origin, sex, marital status, age (provided you have the capacity to enter into a binding contract), because all or part of your income may be derived from any public assistance program, or because you have, in good faith, exercised any right under the Consumer Credit Protection Act. The federal agency that administers our compliance with these federal laws is the Federal Trade Commission, Equal Credit Opportunity, Washington, DC 20580.
            </p>
          </section>

          {/* Contact Information */}
          <section id="contact-information" className="flex flex-col gap-4 scroll-mt-6">
            <h2 className="text-P1-Navy text-xl lg:text-2xl font-bold font-inter border-b border-neutral-100 pb-2 flex items-center gap-3">
              <span className="text-P2-Gold font-mono text-base lg:text-lg">04.</span> Contact Information
            </h2>
            <p className="text-neutral-600 text-sm lg:text-base leading-relaxed text-justify">
              If you have questions about our licensing, please contact us.
            </p>

            <div className="bg-gradient-to-br from-P1-Navy to-neutral-900 text-white rounded-2xl p-6 lg:p-8 flex flex-col gap-4 shadow-md relative overflow-hidden select-none mt-2">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
              <h4 className="text-P2-Gold text-base lg:text-lg font-bold tracking-wider uppercase">
                Drift Financial LLC
              </h4>
              <div className="flex flex-col gap-3 text-neutral-300 text-xs lg:text-sm">
                <div className="flex items-start gap-2.5">
                  <span className="text-base">📍</span>
                  <span>209 W Sixth St, Royal Oak MI 48067</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-base">📞</span>
                  <a href="tel:888-338-2952" className="hover:text-white hover:underline text-white font-semibold">888-338-2952</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-base">✉️</span>
                  <a href="mailto:Drift@Driftfinancial.com" className="hover:text-white hover:underline text-white font-semibold">Drift@Driftfinancial.com</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🏛️</span>
                  <span>NMLS #2822905 · Equal Housing Lender</span>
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