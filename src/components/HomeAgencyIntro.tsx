import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Spacious white editorial statement introducing Neyza without card chrome.
 */
export default function HomeAgencyIntro() {
  return (
    <section
      id="agency-intro"
      className="relative w-full py-20 sm:py-28 lg:py-36 bg-[#FFFFFF] text-[#101010] border-t border-[#DEDEDE]"
    >
      <div className="neyza-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-3 pt-2">
            <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#626262]">
              About Neyza
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-9"
          >
            <h2 className="font-display font-medium tracking-[-0.04em] leading-[1.08] text-[#101010] text-[clamp(2rem,4.1vw,3.65rem)] [text-wrap:balance]">
              We bring design, technology and marketing together to help businesses become
              easier to <span className="text-[#244BFF]">find</span>,{' '}
              <span className="neyza-accent-serif font-normal text-[1.06em]">trust</span> and
              choose
              <span
                aria-hidden="true"
                className="inline-block w-[0.15em] h-[0.15em] ml-[0.04em] rounded-full bg-[#244BFF] align-baseline"
              />
              <span className="sr-only">.</span>
            </h2>

            <div className="mt-10 sm:mt-12">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 pb-1.5 border-b-[1.5px] border-[#101010] hover:border-[#244BFF] text-[15px] font-semibold text-[#101010] hover:text-[#244BFF] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
              >
                <span>About the studio</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
