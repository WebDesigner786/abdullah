import React, { useId } from 'react';

export type MiniAbdullahExpression = 'friendly' | 'curious' | 'thinking' | 'happy' | 'empathetic';

interface MiniAbdullahAvatarProps {
  expression: MiniAbdullahExpression;
  className?: string;
}

export const MiniAbdullahAvatar: React.FC<MiniAbdullahAvatarProps> = ({
  expression,
  className = '',
}) => (
  <AvatarIllustration expression={expression} className={className} />
);

const AvatarIllustration: React.FC<MiniAbdullahAvatarProps> = ({ expression, className = '' }) => {
  const id = useId().replace(/:/g, '');
  const backgroundId = `mini-avatar-bg-${id}`;
  const hoodieId = `mini-avatar-hoodie-${id}`;
  const skinId = `mini-avatar-skin-${id}`;
  const hairId = `mini-avatar-hair-${id}`;
  const frameId = `mini-avatar-frame-${id}`;

  return (
    <svg
      viewBox="0 0 256 256"
      aria-hidden="true"
      className={`mini-abdullah-avatar mini-abdullah-avatar--${expression} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
      <linearGradient id={backgroundId} x1="20" y1="14" x2="232" y2="250" gradientUnits="userSpaceOnUse">
        <stop stopColor="#172746" />
        <stop offset=".58" stopColor="#2365a3" />
        <stop offset="1" stopColor="#28aebc" />
      </linearGradient>
      <linearGradient id={hoodieId} x1="66" y1="173" x2="184" y2="261" gradientUnits="userSpaceOnUse">
        <stop stopColor="#42dfdc" />
        <stop offset="1" stopColor="#2871d2" />
      </linearGradient>
      <linearGradient id={skinId} x1="94" y1="92" x2="172" y2="177" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffdcba" />
        <stop offset="1" stopColor="#e9a176" />
      </linearGradient>
      <linearGradient id={hairId} x1="78" y1="48" x2="176" y2="119" gradientUnits="userSpaceOnUse">
        <stop stopColor="#273754" />
        <stop offset="1" stopColor="#111827" />
      </linearGradient>
      <clipPath id={frameId}>
        <rect width="256" height="256" rx="56" />
      </clipPath>
      </defs>
      <g clipPath={`url(#${frameId})`}>
      <rect width="256" height="256" fill={`url(#${backgroundId})`} />
      <circle cx="128" cy="126" r="104" fill="#d2ffff" fillOpacity=".08" />
      <circle className="mini-abdullah-avatar__sparkle" cx="47" cy="91" r="3" fill="#e1ffff" />
      <path className="mini-abdullah-avatar__sparkle mini-abdullah-avatar__sparkle--delay" d="M207 75v8m-4-4h8" stroke="#e1ffff" strokeLinecap="round" strokeWidth="2.5" />
      <ellipse cx="128" cy="239" rx="76" ry="13" fill="#071126" fillOpacity=".32" />
      <g className="mini-abdullah-avatar__character">
        <path d="M53 256c4-42 24-71 55-79h40c32 8 51 37 55 79H53Z" fill={`url(#${hoodieId})`} />
        <path d="M91 180c8 17 20 25 37 25s29-8 37-25l-19-9h-36l-19 9Z" fill={`url(#${skinId})`} />
        <path d="M95 185c9 12 20 18 33 18s24-6 33-18l15 11c-8 22-25 34-48 34s-40-12-48-34l15-11Z" fill="#f3f8ff" />
        <path d="m111 195 17 16 17-16" stroke="#a9c5e9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <path d="m121 211 7 45h-15l8-45Z" fill="#1e56a9" />
        <path d="M128 215v23m0 7v2" stroke="#a6eaf0" strokeLinecap="round" strokeWidth="3" />
        <path d="M65 213c9-16 21-25 37-31l15 16-22 26-30-11Zm126 0c-9-16-21-25-37-31l-15 16 22 26 30-11Z" fill="#2586d8" />
        <path d="M73 221c9 4 17 5 25 2m85-2c-9 4-17 5-25 2" stroke="#77f0e9" strokeLinecap="round" strokeOpacity=".7" strokeWidth="3" />
        <g className="mini-abdullah-avatar__face" transform="translate(-19 -18) scale(1.15)">
        <path d="M87 116c0-34 16-58 41-58s41 24 41 58v25c0 26-18 45-41 45s-41-19-41-45v-25Z" fill={`url(#${skinId})`} />
        <path d="M84 119c-5-23-1-45 11-59 8-10 20-16 35-16 26 0 44 17 47 43-12-2-22-9-29-20-8 13-27 21-58 23l-6 29Z" fill={`url(#${hairId})`} />
        <path d="M92 75c13 3 28 1 43-7-7 12-21 20-42 23" fill="#3c4d6c" />
        <path d="M81 118c-9-2-14 3-13 12 1 8 8 12 17 10m91-22c9-2 14 3 13 12-1 8-8 12-17 10" fill={`url(#${skinId})`} />
        <g className="mini-abdullah-avatar__brows" fill="none" stroke="#513a37" strokeLinecap="round" strokeWidth="3.5">
          {expression === 'empathetic' ? (
            <>
              <path d="M98 126c5-5 11-5 16 0" />
              <path d="M142 126c5-5 11-5 16 0" />
            </>
          ) : expression === 'curious' || expression === 'thinking' ? (
            <>
              <path d="M98 123c5-3 11-3 16 0" />
              <path d="M142 123c5-3 11-3 16 0" />
            </>
          ) : (
            <>
              <path d="M98 126c5-4 11-4 16 0" />
              <path d="M142 126c5-4 11-4 16 0" />
            </>
          )}
        </g>
        <g className="mini-abdullah-avatar__eyes">
          <ellipse cx="106" cy="137" rx={expression === 'curious' ? 5 : 4} ry={expression === 'curious' ? 7 : 5.5} fill="#fff" />
          <ellipse cx="150" cy="137" rx={expression === 'curious' ? 5 : 4} ry={expression === 'curious' ? 7 : 5.5} fill="#fff" />
          <g className="mini-abdullah-avatar__pupils" fill="#25324d">
            <ellipse cx="107" cy="138" rx="2.5" ry="3.5" />
            <ellipse cx="151" cy="138" rx="2.5" ry="3.5" />
          </g>
        </g>
        <path d="M128 137c-1 6-4 12-3 15 1 2 4 3 7 2" stroke="#d48b6d" strokeLinecap="round" strokeWidth="2.5" />
        {expression === 'happy' ? (
          <g className="mini-abdullah-avatar__mouth">
            <path d="M112 157c8 14 24 14 32 0-8 4-24 4-32 0Z" fill="#a94550" />
            <path d="M116 159c7 3 17 3 24 0" stroke="#fff4e8" strokeLinecap="round" strokeWidth="2.5" />
          </g>
        ) : expression === 'curious' || expression === 'thinking' ? (
          <ellipse className="mini-abdullah-avatar__mouth" cx="128" cy="161" rx="4" ry="5" fill="#a94550" />
        ) : expression === 'empathetic' ? (
          <path className="mini-abdullah-avatar__mouth" d="M115 164c8-7 18-7 26 0" stroke="#9e4d4d" strokeLinecap="round" strokeWidth="3" />
        ) : (
          <>
            <path className="mini-abdullah-avatar__mouth" d="M114 159c8 9 20 9 28 0" stroke="#9e4d4d" strokeLinecap="round" strokeWidth="3" />
            <path d="M117 160c6 4 16 4 22 0" stroke="#fff3e8" strokeLinecap="round" strokeWidth="2" />
          </>
        )}
        <path d="M82 112c1-21 10-39 25-48m69 54c2-7 3-15 1-24" stroke="#141d33" strokeLinecap="round" strokeWidth="5" />
        <circle cx="98" cy="151" r="5" fill="#ee8580" fillOpacity=".36" />
        <circle cx="158" cy="151" r="5" fill="#ee8580" fillOpacity=".36" />
        </g>
      </g>
      <path d="M0 224c40-10 64 8 101 4s67-17 100-8 40 14 55 10v26H0v-32Z" fill="#07172c" fillOpacity=".18" />
      </g>
    </svg>
  );
};
