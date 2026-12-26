interface PropifyArtboardProps {
  variant?: 'ice' | 'blue';
  className?: string;
}

/**
 * Clean editorial product artboard showcasing Propify's real hero interface
 * without stock device mockups.
 */
export default function PropifyArtboard({
  variant = 'ice',
  className = '',
}: PropifyArtboardProps) {
  const isBlue = variant === 'blue';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[8px] flex items-end justify-center px-5 pt-7 sm:px-9 sm:pt-10 lg:px-12 lg:pt-12 ${
        isBlue
          ? 'bg-[#244BFF]'
          : 'bg-[#EDF1FF] border border-[#DEDEDE]'
      } ${className}`}
    >
      <div className="w-full overflow-hidden rounded-t-[6px] bg-[#FFFFFF] border border-b-0 border-[#101010]/10 shadow-[0_22px_50px_rgba(16,16,16,0.16)] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] origin-bottom">
        <img
          src="/images/projects/propify/propify-01-hero.webp"
          alt="Propify — real estate SaaS platform hero website design"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-auto block object-cover object-top"
        />
      </div>
    </div>
  );
}
