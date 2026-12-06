export const BrandLogo = ({ size = 'md' }) => {
  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Mountain + </> + Nest + Green Leaves Icon */}
      <span
        className={`relative flex ${iconSize} items-center justify-center rounded-xl bg-white ring-1 ring-slate-200/90 shadow-sm`}
      >
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
          {/* Himalayan Mountain Peaks */}
          <path
            d="M8 24L18 11L23 17L28 9L38 24"
            stroke="#0F2936"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 15L18 17.5L20.5 14.5M25.5 13L28 16L30.5 13.5"
            stroke="#0F2936"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* </> Code Symbol */}
          <path
            d="M19.5 21.5L16.2 24.5L19.5 27.5M28.5 21.5L31.8 24.5L28.5 27.5M25.3 20.5L22.7 28.5"
            stroke="#0F2936"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Woven Nest Twigs */}
          <path
            d="M10 28.5C14 35.5 34 35.5 38 28.5"
            stroke="#0F2936"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12.5 31.5C17 37.5 31 37.5 35.5 31.5"
            stroke="#0F2936"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M15.5 34.5C19.5 39 28.5 39 32.5 34.5"
            stroke="#0F2936"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Two Green Leaves on Right */}
          <path
            d="M34.5 29.5C35.5 26 38.5 24.2 41 24.5C40.5 27.5 38 29.5 34.5 29.5Z"
            fill="#15803D"
          />
          <path
            d="M36 31.2C38.2 29.2 41.2 29 43 30.2C41.2 32.4 38.2 32.8 36 31.2Z"
            fill="#22C55E"
          />
        </svg>
      </span>

      {/* Brand Name: Code Nest / Nepal */}
      <span className="flex flex-col leading-tight">
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          Code Nest
        </span>
        <span className="text-xs font-medium text-slate-500 sm:text-sm">Nepal</span>
      </span>
    </span>
  );
};