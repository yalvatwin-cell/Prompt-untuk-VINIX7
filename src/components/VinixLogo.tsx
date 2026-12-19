interface VinixLogoProps {
  variant?: 'default' | 'footer';
  className?: string;
}

export function VinixLogo({ variant = 'default', className = '' }: VinixLogoProps) {
  const wordmark = (
    <svg
      width="92"
      height="22"
      viewBox="0 0 92 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VINIX7"
      className={className}
    >
      <text
        x="0"
        y="19"
        fill="#002F87"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="-0.04em"
        fontStyle="italic"
      >
        VINIX
      </text>
      <text
        x="63"
        y="19"
        fill="#FFDF42"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="-0.02em"
        fontStyle="italic"
      >
        7
      </text>
    </svg>
  );

  if (variant === 'footer') {
    return (
      <span className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 shadow-sm">
        {wordmark}
      </span>
    );
  }

  return wordmark;
}
