interface PropifyArtboardProps {
  variant?: 'ice' | 'blue';
  className?: string;
}

/**
 * Full-bleed responsive Propify cover artwork used on the homepage Selected Work
 * section and the dedicated Work page.
 */
export default function PropifyArtboard({
  variant = 'ice',
  className = '',
}: PropifyArtboardProps) {
  const isBlue = variant === 'blue';

  return (
    <div
      className={`relative w-full aspect-[16/10] sm:aspect-[3/2] overflow-hidden rounded-[8px] ${
        isBlue ? 'bg-[#244BFF]' : 'bg-[#F4F3EE] border border-[#DEDEDE]'
      } ${className}`}
    >
      <picture className="block w-full h-full">
        <source
          media="(max-width: 639px)"
          srcSet="/images/projects/propify/Propify-mobile.webp"
        />
        <img
          src="/images/projects/propify/Propify-grid.webp"
          alt="Propify — real estate SaaS platform cover artwork"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="block w-full h-full object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </picture>
    </div>
  );
}
