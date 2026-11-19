import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import BackgroundGlows from '../components/BackgroundGlows';
import Breadcrumbs from '../components/Breadcrumbs';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAFAFC] dark:bg-[#030303] text-zinc-950 dark:text-white selection:bg-[#0048ff]/30 overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Privacy Policy | neyza.</title>
        <meta name="description" content="Privacy Policy for neyza. Creative Growth Agency" />
        <meta property="og:title" content="Privacy Policy | neyza." />
        <meta property="og:description" content="Privacy Policy for neyza. Creative Growth Agency" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://neyza.xyz/privacy-policy" />
        <link rel="canonical" href="https://neyza.xyz/privacy-policy" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Privacy Policy | neyza." />
        <meta name="twitter:description" content="Privacy Policy for neyza. Creative Growth Agency" />
      </Helmet>

      <BackgroundGlows />
      <Header />

      <main className="relative pt-40 pb-32 z-10">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-20">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" }
            ]} 
            className="justify-center mb-8"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6 tracking-tight text-zinc-950 dark:text-white">Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-[#0048ff] dark:from-white dark:to-[#0048ff]">Policy</span></h1>
            <p className="text-zinc-600 dark:text-zinc-400 font-light text-lg lg:text-xl max-w-2xl mx-auto">
              Last updated: August 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-[#0048ff] hover:prose-a:text-[#9e3dff] dark:hover:prose-a:text-[#c479ff] prose-a:transition-colors prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-p:font-light prose-p:leading-relaxed prose-li:text-zinc-600 dark:prose-li:text-zinc-400 prose-li:font-light"
          >
            <div className="p-8 lg:p-12 rounded-[2rem] border border-zinc-200 dark:border-white/5 bg-white/95 dark:bg-white/[0.01] backdrop-blur-sm shadow-sm dark:shadow-none">
              <section className="mb-10">
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">1. Introduction</h2>
                <p>
                  Welcome to neyza. ("we", "our", or "us"). We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">2. The Data We Collect About You</h2>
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
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">3. How We Use Your Personal Data</h2>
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
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">4. Data Security</h2>
                <p>
                  We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">5. Data Retention</h2>
                <p>
                  We will only retain your personal data for as long as reasonably necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, regulatory, tax, accounting or reporting requirements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl text-zinc-950 dark:text-white mb-4">6. Contact Us</h2>
                <p>
                  If you have any questions about this privacy policy or our privacy practices, please contact us at:
                </p>
                <p className="mt-4">
                  Email: <a href="mailto:contact@neyza.xyz">contact@neyza.xyz</a><br />
                  Location: Hazaribagh, Jharkhand, India
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
