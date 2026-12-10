import React from 'react';

interface Logo3DProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo3D: React.FC<Logo3DProps> = ({ size = 'md', className = '' }) => {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-14 h-14'
      : 'w-11 h-11';

  return (
    <div className={`logo-3d-perspective inline-flex items-center justify-center ${className}`}>
      <div
        className={`logo-3d-cube ${dimensions}`}
        style={{
          width: size === 'sm' ? 36 : size === 'lg' ? 54 : 44,
          height: size === 'sm' ? 36 : size === 'lg' ? 54 : 44,
        }}
      >
        {/* Back 3D Depth Layer */}
        <div
          className="logo-3d-face rounded-xl bg-gradient-to-br from-[#0D222B] to-[#163745] border border-[#D4AF37]/40 shadow-xl"
          style={{ transform: 'translateZ(-8px) scale(0.96)' }}
        />

        {/* Mid Metallic #235367 Body */}
        <div
          className="logo-3d-face rounded-xl bg-gradient-to-br from-[#163745] via-[#235367] to-[#2E6E88] border border-[#D4AF37]/75 shadow-[0_10px_24px_rgba(11,30,38,0.55),inset_0_1px_1px_rgba(255,255,255,0.28)]"
          style={{ transform: 'translateZ(0px)' }}
        />

        {/* Side Specular Edge Highlight */}
        <div
          className="logo-3d-face rounded-xl bg-gradient-to-tr from-transparent via-white/10 to-[#E5C158]/25 pointer-events-none"
          style={{ transform: 'translateZ(4px)' }}
        />

        {/* Front Floating 3D Geometric Code + Book Emblem (No Text) */}
        <div
          className="logo-3d-face flex items-center justify-center pointer-events-none"
          style={{ transform: 'translateZ(10px)' }}
        >
          <svg
            viewBox="0 0 48 48"
            className="w-7 h-7 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="logoGoldFacet" x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F6DF8D" />
                <stop offset="48%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#A97F18" />
              </linearGradient>
              <linearGradient id="logoTealFacet" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3D85A3" />
                <stop offset="100%" stopColor="#173846" />
              </linearGradient>
            </defs>

            {/* Isometric Hexagonal / Diamond Frame */}
            <path
              d="M24 4L41 13.5V34.5L24 44L7 34.5V13.5L24 4Z"
              fill="url(#logoTealFacet)"
              stroke="url(#logoGoldFacet)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Open Book Wings */}
            <path
              d="M24 17C20.5 14.8 16 14.5 12.5 16V30.5C16 29.2 20.5 29.5 24 31.8C27.5 29.5 32 29.2 35.5 30.5V16C32 14.5 27.5 14.8 24 17Z"
              fill="rgba(255,255,255,0.12)"
              stroke="url(#logoGoldFacet)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />

            {/* Center Spine */}
            <path
              d="M24 17V32"
              stroke="url(#logoGoldFacet)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Floating Gold Code Chevrons */}
            <path
              d="M17.5 21L14.5 23.5L17.5 26"
              stroke="#F6DF8D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M30.5 21L33.5 23.5L30.5 26"
              stroke="#F6DF8D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
