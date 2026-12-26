import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#101010] selection:bg-[#244BFF]/15 font-sans">
      <Helmet>
        <title>Privacy Policy | neyza.</title>
        <meta name="description" content="Privacy Policy for neyza. Creative Growth Agency" />
        <link rel="canonical" href="https://neyza.xyz/privacy-policy" />
      </Helmet>

      <Header />

      <main className="relative pt-32 sm:pt-40 pb-24 sm:pb-32">
        <div className="neyza-container max-w-[820px]">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Privacy Policy' },
            ]}
            className="mb-8"
          />

          <header className="pb-12 mb-12 border-b border-[#DEDEDE]">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
              Legal
            </span>
            <h1 className="font-display text-[clamp(48px,6vw,88px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010] mb-5">
              Privacy{' '}
              <span className="whitespace-nowrap inline-block">
                Policy
                <BluePeriod />
              </span>
            </h1>
            <p className="text-[16px] text-[#626262]">Last updated: August 2026</p>
          </header>

          <div className="prose prose-zinc max-w-[740px] prose-headings:font-display prose-headings:font-bold prose-headings:tracking-[-0.025em] prose-headings:text-[#101010] prose-a:text-[#244BFF] hover:prose-a:text-[#173ADC] prose-p:text-[17px] prose-p:text-[#2A2A2A] prose-p:leading-[1.7] prose-li:text-[16.5px] prose-li:text-[#2A2A2A] prose-li:leading-[1.65]">
            <section className="mb-10">
              <h2 className="text-2xl mb-4">1. Introduction</h2>
              <p>
                Welcome to neyza. (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl mb-4">2. The Data We Collect About You</h2>
              <p>
                Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data</strong> includes billing address, email address and telephone numbers.</li>
                <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl mb-4">3. How We Use Your Personal Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                <li>Where we need to comply with a legal obligation.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl mb-4">5. Data Retention</h2>
              <p>
                We will only retain your personal data for as long as reasonably necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, regulatory, tax, accounting or reporting requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this privacy policy or our privacy practices, please contact us at:
              </p>
              <p className="mt-4">
                Email: <a href="mailto:contact@neyza.xyz">contact@neyza.xyz</a>
                <br />
                Location: Hauz Khas, New Delhi
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
