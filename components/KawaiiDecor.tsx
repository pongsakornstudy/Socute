import React from 'react';

export const PinkRibbonBow: React.FC<{ className?: string }> = ({
  className = 'w-11 h-8',
}) => (
  <svg
    viewBox="0 0 80 56"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Ribbon tails */}
    <path
      d="M35 30 L21 50 L31 46 L38 33 Z"
      fill="#FFA8C5"
      stroke="#CE6B8D"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M45 30 L59 50 L49 46 L42 33 Z"
      fill="#FFA8C5"
      stroke="#CE6B8D"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Left loop */}
    <path
      d="M37 25 C22 8, 5 14, 9 28 C12 39, 27 36, 37 28 Z"
      fill="#FFBBD2"
      stroke="#CE6B8D"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 25 C23 19, 17 21, 18 27"
      stroke="#FFF0F5"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Right loop */}
    <path
      d="M43 25 C58 8, 75 14, 71 28 C68 39, 53 36, 43 28 Z"
      fill="#FFBBD2"
      stroke="#CE6B8D"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path
      d="M48 25 C57 19, 63 21, 62 27"
      stroke="#FFF0F5"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Center knot */}
    <ellipse
      cx="40"
      cy="26"
      rx="7"
      ry="6.5"
      fill="#FF98BA"
      stroke="#CE6B8D"
      strokeWidth="2.5"
    />
    <circle cx="38" cy="24" r="2" fill="#FFE6F0" />
  </svg>
);

export const SparkleStar: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-5 h-5', color = '#FFD56B' }) => (
  <svg
    viewBox="0 0 28 28"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14 2 C15.2 9.5, 18.5 12.8, 26 14 C18.5 15.2, 15.2 18.5, 14 26 C12.8 18.5, 9.5 15.2, 2 14 C9.5 12.8, 12.8 9.5, 14 2 Z"
      fill={color}
      stroke="#E6AF3C"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const PawPrintBadge: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 40 40"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="20" cy="26" rx="9" ry="7.5" fill="#FF9CBD" stroke="#D96E92" strokeWidth="2" />
    <circle cx="10.5" cy="17" r="4" fill="#FF9CBD" stroke="#D96E92" strokeWidth="2" />
    <circle cx="17" cy="12" r="4.2" fill="#FF9CBD" stroke="#D96E92" strokeWidth="2" />
    <circle cx="24" cy="12" r="4.2" fill="#FF9CBD" stroke="#D96E92" strokeWidth="2" />
    <circle cx="30" cy="17" r="4" fill="#FF9CBD" stroke="#D96E92" strokeWidth="2" />
  </svg>
);

export const GoldStarCoin: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="18" cy="18" r="15.5" fill="#FFE074" stroke="#E0A52B" strokeWidth="2.5" />
    <circle cx="18" cy="18" r="11.5" fill="#FFF0AE" opacity="0.65" />
    <path
      d="M18 8.5 L20.7 14.3 L27 15.1 L22.4 19.5 L23.6 25.8 L18 22.8 L12.4 25.8 L13.6 19.5 L9 15.1 L15.3 14.3 Z"
      fill="#FFC738"
      stroke="#C98A15"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const SleepingCatBannerArt: React.FC<{ className?: string }> = ({
  className = 'w-32 h-24',
}) => (
  <svg
    viewBox="0 0 180 120"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Pink Cushion */}
    <ellipse cx="95" cy="96" rx="68" ry="20" fill="#FFB8D0" stroke="#D97C9B" strokeWidth="2.5" />
    {/* Sleeping Cat Body */}
    <path
      d="M52 84 C52 55, 86 44, 122 50 C148 55, 160 72, 152 88 C144 100, 62 100, 52 84 Z"
      fill="#FFFDFD"
      stroke="#6B4D57"
      strokeWidth="2.6"
    />
    {/* Calico Patches */}
    <path d="M110 49 C125 48, 138 56, 134 66 C124 70, 110 62, 110 49 Z" fill="#F7C79E" />
    {/* Ears */}
    <path d="M58 59 L50 38 L71 48 Z" fill="#FFFDFD" stroke="#6B4D57" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M58 55 L55 44 L66 49 Z" fill="#FFB8CF" />
    <path d="M84 48 L96 34 L98 52 Z" fill="#F7C79E" stroke="#6B4D57" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M88 47 L94 40 L95 50 Z" fill="#FFB8CF" />
    {/* Closed Sleeping Eyes */}
    <path d="M62 72 Q68 77 74 72" stroke="#6B4D57" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M84 72 Q90 77 96 72" stroke="#6B4D57" strokeWidth="2.6" strokeLinecap="round" />
    {/* Rosy cheeks */}
    <ellipse cx="59" cy="78" rx="5" ry="3" fill="#FFAEC8" opacity="0.7" />
    <ellipse cx="99" cy="78" rx="5" ry="3" fill="#FFAEC8" opacity="0.7" />
    {/* Tiny nose/smile */}
    <path d="M77 77 Q79 80 81 77" stroke="#6B4D57" strokeWidth="2" strokeLinecap="round" />
    {/* Floating Hearts & Zzz */}
    <text x="128" y="34" fontSize="14" fill="#E688A8" fontWeight="bold">z</text>
    <text x="140" y="23" fontSize="18" fill="#E688A8" fontWeight="bold">Z</text>
    <path d="M34 52 C34 48, 28 48, 28 52 C28 56, 34 60, 34 60 C34 60, 40 56, 40 52 C40 48, 34 48, 34 52 Z" fill="#FFA3C2" />
  </svg>
);
