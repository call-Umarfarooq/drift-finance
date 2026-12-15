import React from 'react';
import Script from 'next/script';

const HelocContent = () => {
  return (
    <section className="w-full py-12 lg:py-24 bg-white flex justify-center">
      <div className="w-full max-w-[1360px] mx-auto px-6 lg:px-10">
        
        {/* Mobile: Image at top | Desktop: Part of right column (hidden on mobile here) */}
        <div className="w-full lg:hidden mb-10">
          <div className="w-full relative rounded-[32px] overflow-hidden">
            <img
              src="/assets/ba474f61bc599ba467dc585ad79658e79601976c.png"
              alt="HELOC Home"
              className="w-full h-auto object-fill rounded-[32px]"
            />
           
          </div>
        </div>

        {/* Two rows on desktop so each side stays balanced:
            Row 1 = intro text | image   ·   Row 2 = benefits + "Ideal For" | form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-10 lg:gap-y-16 items-start">

          {/* ── Row 1, left: heading + intro ── */}
          <div className="w-full lg:max-w-[612px]">
              {/* Main Heading */}
              <div className="flex flex-col gap-4">
                <h2 className="text-P1-Navy text-2xl lg:text-6xl font-semibold font-inter capitalize leading-7 lg:leading-[75px]">
                  HELOC
                </h2>
                <div className="text-Secondary-Deep-Navy text-[10px] lg:text-base font-normal font-poppins leading-4 lg:leading-7 opacity-90 lg:opacity-100">
                  A HELOC, or Home Equity Line of Credit, allows homeowners to borrow against the available equity in their home through a flexible revolving line of credit. Unlike a traditional loan that provides a lump sum, a HELOC works similarly to a credit card, allowing borrowers to access funds as needed during the draw period.
                  <br /><br />
                  HELOCs are commonly used for home improvements, debt consolidation, emergency expenses, business investments, tuition costs, or other major financial needs. Since the loan is secured by the home, HELOCs often offer lower interest rates than credit cards or unsecured personal loans.
                  <br /><br />
                  Borrowers only pay interest on the amount they use, making a HELOC a flexible financing solution for ongoing or unexpected expenses. Many HELOC programs also offer interest-only payment options during the draw period.
                </div>
              </div>
          </div>

          {/* ── Row 1, right: image (desktop only; mobile shows it at the top) ── */}
          <div className="hidden lg:block w-full relative rounded-[40px] overflow-hidden">
            <img
              src="/assets/ba474f61bc599ba467dc585ad79658e79601976c.png"
              alt="HELOC Home"
              className="w-full h-[460px] object-cover rounded-[40px]"
            />
          </div>

          {/* ── Row 2, left: key benefits + ideal for ── */}
          <div className="flex flex-col gap-6 lg:gap-12 w-full lg:max-w-[612px]">
              {/* Key Benefits */}
              <div className="flex flex-col gap-4 lg:gap-8">
                <h3 className="text-P1-Navy text-2xl lg:text-4xl font-semibold font-inter capitalize leading-7 lg:leading-normal">
                  Key Benefits of HELOCs:
                </h3>

                <div className="flex flex-col gap-3 lg:gap-4">
                  {[
                    'Access funds when needed',
                    'Borrow only what you use',
                    'Flexible revolving credit line',
                    'Lower interest rates compared to many unsecured loans',
                    'Ideal for renovations, debt consolidation, or major expenses',
                    'Potential tax benefits (consult a tax professional)',
                  ].map((item, index) => (
                    <div key={index} className="flex justify-start items-center gap-2.5 lg:gap-4">
                      <div className="flex-shrink-0 size-4 lg:size-6 rounded-full border border-P2-Gold flex items-center justify-center p-0.5">
                        <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#BC955C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-P1-Navy text-[10px] lg:text-lg font-normal font-poppins leading-6">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For Box */}
              <div className="w-full lg:max-w-[575px] p-4 lg:p-8 bg-teal-950/20 lg:bg-teal-950/25 rounded-2xl lg:rounded-[32px]">
                <div className="text-P1-Navy text-[10px] lg:text-xl font-inter leading-4 lg:leading-8">
                  <span className="font-bold block lg:inline">Ideal For:</span>
                  <div className="mt-1 lg:mt-4 font-normal space-y-1 lg:space-y-2">
                    <p>• Homeowners with available equity</p>
                    <p>• Individuals planning home renovations</p>
                    <p>• Borrowers consolidating high-interest debt</p>
                    <p>• Homeowners seeking flexible financing options</p>
                  </div>
                </div>
              </div>
          </div>

          {/* ── Row 2, right: contact form ── */}
          <div className="w-full">
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/pSIJZoYOoM2ISHNZNzAC"
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '0px' }}
              id="inline-pSIJZoYOoM2ISHNZNzAC"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Homepage - Contact Us"
              data-height="861"
              data-layout-iframe-id="inline-pSIJZoYOoM2ISHNZNzAC"
              data-form-id="pSIJZoYOoM2ISHNZNzAC"
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title="Homepage - Contact Us"
            />
            <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HelocContent;