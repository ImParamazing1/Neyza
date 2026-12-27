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
      className={`relative w-full aspect-[3/2] overflow-hidden rounded-[8px] ${
        isBlue ? 'bg-[#244BFF]' : 'bg-[#EDEAE4] border border-[#DEDEDE]'
      } ${className}`}
    >
      <img
        src="/assets/aistudio/Propify_2_52ca343d.jpg"
        alt="Propify — real estate SaaS platform dashboard displayed on a tablet framed by architectural plaster forms"
        referrerPolicy="no-referrer"
        loading="lazy"
        className="block w-full h-full object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
