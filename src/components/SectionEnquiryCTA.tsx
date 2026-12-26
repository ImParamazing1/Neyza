import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import BluePeriod from './BluePeriod';

interface SectionEnquiryCTAProps {
  label?: string;
  heading?: string;
  accentWord?: string;
  description?: string;
  ctaLabel?: string;
  to?: string;
  className?: string;
}

/**
 * Restrained editorial closing enquiry band for inner pages.
 */
export default function SectionEnquiryCTA({
  label,
  heading = 'Have a project in mind',
  accentWord,
  description = 'Share a few lines about what you are building or trying to improve. We respond directly without generic sales scripts.',
  ctaLabel = "Let's talk",
  to = '/#cta-section',
  className = '',
}: SectionEnquiryCTAProps) {
  return (
    <section
      className={`relative w-full py-20 sm:py-28 lg:py-32 bg-[#080808] text-[#FFFFFF] border-t border-[#292929] ${className}`}
    >
      <div className="neyza-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
        >
          <div className="lg:col-span-8">
            {label && (
              <span className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-5">
                {label}
              </span>
            )}
            <h2 className="font-display font-semibold tracking-[-0.045em] leading-[0.98] text-[#FFFFFF] text-[clamp(2.5rem,5.2vw,4.75rem)] [text-wrap:balance]">
              {accentWord ? (
                <>
                  {heading.replace(/\.$/, '')}{' '}
                  <span className="whitespace-nowrap inline-block">
                    <span className="neyza-accent-serif">{accentWord.replace(/\.$/, '')}</span>
                    <BluePeriod />
                  </span>
                </>
              ) : (
                (() => {
                  const text = heading.replace(/\.$/, '').trim();
                  const words = text.split(' ');
                  const last = words.pop() || '';
                  return (
                    <>
                      {words.length > 0 ? `${words.join(' ')} ` : ''}
                      <span className="whitespace-nowrap inline-block">
                        {last}
                        <BluePeriod />
                      </span>
                    </>
                  );
                })()
              )}
            </h2>
            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-[#A6A6A6] max-w-xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to={to}
              className="group inline-flex items-center justify-center gap-2 h-13 px-8 rounded-full bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF] text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
