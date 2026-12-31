interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  variant = 'dark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const isLight = variant === 'light';

  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[1.2rem]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        {/* Shield foundation */}
        <path
          d="M7 18.5L20 10.2L33 18.5V27.2C33 32.5 27.1 36.1 20 38.2C12.9 36.1 7 32.5 7 27.2V18.5Z"
          fill={isLight ? '#152A4C' : '#0C1B33'}
          stroke={isLight ? '#FFFFFF' : 'none'}
          strokeWidth={isLight ? '1.35' : '0'}
          strokeOpacity={isLight ? '0.28' : '0'}
        />
        {/* Signature Supreme Red roof-peak chevron */}
        <path
          d="M1.8 16.4L20 3.8L38.2 16.4L35.4 19.9L20 9.4L4.6 19.9L1.8 16.4Z"
          fill="#DA291C"
        />
        {/* Crisp architectural gable trim line */}
        <path
          d="M10.2 19.6L20 13.2L29.8 19.6"
          stroke={isLight ? '#FFFFFF' : '#E2E8F0'}
          strokeWidth="1"
          strokeOpacity="0.4"
          strokeLinecap="square"
        />
        {/* Geometric SR monogram */}
        <path
          d="M18.3 23C18.3 21.7 17 20.9 15.1 20.9C13.2 20.9 11.9 21.8 11.9 23.2C11.9 24.6 13.2 25.3 15.1 25.7C17 26.1 18.4 26.8 18.4 28.5C18.4 30.1 17 31.1 15 31.1C13.1 31.1 11.8 30.2 11.7 28.9"
          stroke="#FFFFFF"
          strokeWidth="2.15"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
        <path
          d="M21.9 31.1V21.1H25.7C27.5 21.1 28.6 22.1 28.6 23.8C28.6 25.3 27.6 26.2 25.9 26.4H21.9M25.4 26.4L28.7 31.1"
          stroke="#FFFFFF"
          strokeWidth="2.15"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      <span className={`font-display font-bold tracking-tight leading-none ${textSize}`}>
        <span className={isLight ? 'text-white' : 'text-[#0c1b33]'}>Supreme</span>{' '}
        <span className={isLight ? 'text-slate-200 font-semibold' : 'text-[#da291c] font-semibold'}>
          Roofing
        </span>
      </span>
    </span>
  );
}
