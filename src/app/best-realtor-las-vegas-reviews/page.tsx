'use client';

import FAQSection from '@/components/sections/FAQSection';
import { getFAQsForPage } from '@/data/page-specific-faqs';
import { trackEvent } from '@/utils';

export default function BestRealtorReviewsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Dr. Jan Duffy - Best Realtor Las Vegas Reviews
          </h1>

          {/* Review Summary Stats */}
          <div className="review-summary bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-4xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-400 mb-2">4.9</div>
                <div className="text-white text-lg">Realtor.com Rating (Dec 2026)</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-400 mb-2">51</div>
                <div className="text-white text-lg">Realtor.com Reviews (Dec 2026)</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-400 mb-2">15+</div>
                <div className="text-white text-lg">Years Experience</div>
              </div>
            </div>
          </div>

          <p className="text-xl sm:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer" className="underline">
              Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)
            </a>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              type="button"
              onClick={() =>
                trackEvent({
                  event: 'cta_click',
                  category: 'conversion',
                  action: 'cta_click',
                  label: 'reviews_consultation',
                  customDimensions: {
                    cd1: 'luxury_buyer',
                    cd2: 'reviews_page',
                    cd3: 'consultation',
                    cd4: '2000',
                  },
                })
              }
              className="btn-accent-buyer text-lg px-8 py-4"
            >
              Schedule Consultation
            </button>
            <button
              type="button"
              onClick={() =>
                trackEvent({
                  event: 'cta_click',
                  category: 'conversion',
                  action: 'cta_click',
                  label: 'reviews_properties',
                  customDimensions: {
                    cd1: 'luxury_buyer',
                    cd2: 'reviews_page',
                    cd3: 'properties',
                    cd4: '2000',
                  },
                })
              }
              className="btn-secondary text-lg px-8 py-4"
            >
              View Luxury Properties
            </button>
          </div>
        </div>
      </section>

      {/* Featured Reviews Section */}
      <section className="featured-reviews bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">
            Client Reviews
          </h2>

          <p className="text-center text-lg text-slate-700">
            <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">
              Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)
            </a>
          </p>
        </div>
      </section>

      {/* Why Choose Dr. Jan Section */}
      <section className="why-choose bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">
            Why Clients Choose Dr. Jan Duffy
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-6">🏆</div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">4.9★ on Realtor.com (51 reviews, December 2026)</h3>
              <p className="text-slate-600">
                Read her client reviews on 
                <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer" className="underline">
                  Realtor.com
                </a>
              </p>
            </div>

            <div className="text-center">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Luxury Market Expert</h3>
              <p className="text-slate-600">
                Specialized knowledge of Las Vegas's most prestigious neighborhoods and luxury
                properties
              </p>
            </div>

            <div className="text-center">
              <div className="text-6xl mb-6">🤝</div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Personalized Service</h3>
              <p className="text-slate-600">
                Every client receives Dr. Jan's direct attention and expertise throughout the entire
                process
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section bg-gradient-to-r from-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience 5-Star Service?</h2>
          <p className="text-xl mb-8 text-slate-200">
            Talk with Dr. Jan Duffy about your luxury real estate needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() =>
                trackEvent({
                  event: 'cta_click',
                  category: 'conversion',
                  action: 'cta_click',
                  label: 'reviews_contact_phone',
                  customDimensions: {
                    cd1: 'luxury_buyer',
                    cd2: 'reviews_page',
                    cd3: 'phone',
                    cd4: '2000',
                  },
                })
              }
              className="btn-accent-buyer text-lg px-8 py-4"
            >
              Call (702) 500-1955
            </button>
            <button
              type="button"
              onClick={() =>
                trackEvent({
                  event: 'cta_click',
                  category: 'conversion',
                  action: 'cta_click',
                  label: 'reviews_contact_email',
                  customDimensions: {
                    cd1: 'luxury_buyer',
                    cd2: 'reviews_page',
                    cd3: 'email',
                    cd4: '2000',
                  },
                })
              }
              className="btn-secondary text-lg px-8 py-4"
            >
              Send Email
            </button>
          </div>
        </div>
      </section>

      {/* Comprehensive Reviews Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
            Why Dr. Jan Duffy is the Best Realtor in Las Vegas
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Exceptional Client Satisfaction and Reviews
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Dr. Jan Duffy's 4.9★ rating from 51 Realtor.com reviews (December 2026) demonstrates her
                commitment to exceptional service and client satisfaction. Dr. Duffy consistently exceeds client expectations while delivering
                outstanding results. This exceptional rating reflects her expertise,
                professionalism, and dedication to client success.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Client reviews consistently highlight Dr. Duffy's market knowledge, negotiation
                skills, attention to detail, and personal service. Many clients become repeat
                clients, returning to Dr. Duffy for subsequent transactions because of the positive
                experience and results achieved. This client loyalty demonstrates the value Dr.
                Duffy provides throughout the real estate process.
              </p>
              <h3 className="text-2xl font-bold text-slate-800 mb-6 mt-8">
                Proven Track Record of Excellence
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dr. Duffy's 15+ years of experience demonstrate her ability to deliver consistent
                results. This track record of success provides
                confidence to clients seeking the best realtor in Las Vegas.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                What Makes Dr. Jan Duffy the Best Choice
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Dr. Duffy's combination of real estate expertise, psychology background, and
                personalized service creates unique advantages for clients. Her understanding of
                client needs, motivations, and decision-making processes enables her to serve
                clients more effectively, particularly in complex situations. This combination of
                expertise and insight sets Dr. Duffy apart from other realtors.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Her extensive knowledge of Las Vegas neighborhoods, market conditions, and buyer
                preferences enables her to provide accurate guidance and strategic advice. This
                expertise, combined with her commitment to client success, ensures clients achieve
                optimal outcomes whether buying or selling luxury properties.
              </p>
              <h3 className="text-2xl font-bold text-slate-800 mb-6 mt-8">
                Client Testimonials and Success Stories
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Client testimonials consistently praise Dr. Duffy's professionalism, market
                knowledge, negotiation skills, and results. These authentic reviews provide insights
                into what clients value most about working with Dr. Duffy, including her attention
                to detail, personal service, and ability to achieve exceptional outcomes. Reading
                these reviews helps potential clients understand the value Dr. Duffy provides.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 mt-12">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Why Clients Choose Dr. Jan Duffy Over Other Realtors
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-4">
                  Exceptional Service and Results
                </h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Dr. Duffy's commitment to exceptional service and results sets her apart from
                  other realtors. Her 4.9★ rating from 51 Realtor.com reviews (December 2026) demonstrates consistent
                  excellence in service delivery. Clients consistently praise her professionalism,
                  market knowledge, and ability to achieve optimal outcomes.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  This commitment to excellence ensures clients receive the highest level of service
                  while achieving their real estate goals. Dr. Duffy's focus on results combined
                  with exceptional service creates value that exceeds what other realtors provide.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-4">
                  Unique Expertise and Background
                </h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Dr. Duffy's unique combination of real estate expertise and psychology background
                  provides advantages that other realtors cannot offer. Her understanding of client
                  motivations and decision-making processes enables her to serve clients more
                  effectively, particularly in complex or emotionally charged situations.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  This unique expertise creates value for clients who benefit from Dr. Duffy's deep
                  understanding of both real estate and human psychology. The combination of these
                  skills ensures clients receive guidance that addresses both practical and
                  emotional aspects of real estate transactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        faqs={getFAQsForPage('service')}
        title="Frequently Asked Questions About Las Vegas Real Estate Agents"
        subtitle="Common questions about choosing and working with the best realtor, answered by your Las Vegas home expert"
      />
    </>
  );
}
