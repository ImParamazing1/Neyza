interface BluePeriodProps {
  className?: string;
  colorClass?: string;
}

/**
 * Signature electric-blue period inspired by the neyza. wordmark.
 */
export default function BluePeriod({
  className = '',
  colorClass = 'bg-[#244BFF]',
}: BluePeriodProps) {
  return (
    <>
      {'\u2060'}
      <span
        aria-hidden="true"
        className={`inline-block w-[0.17em] h-[0.17em] ml-[0.04em] rounded-full align-baseline ${colorClass} ${className}`}
      />
      <span className="sr-only">.</span>
    </>
  );
}
