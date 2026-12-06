import React from 'react';

export type MiniAbdullahExpression = 'friendly' | 'curious' | 'thinking' | 'happy' | 'empathetic';

interface MiniAbdullahAvatarProps {
  expression: MiniAbdullahExpression;
  className?: string;
}

/** [x, y, width?, height?] on a 16×16 pixel grid. */
type Px = [number, number, number?, number?];

const C = {
  bg: '#11201A',
  hair: '#20160F',
  skin: '#E8B48C',
  skinShade: '#D59A72',
  hoodie: '#4FD69A',
  hoodieShade: '#2F9E6C',
  string: '#E6EDE8',
  ink: '#1A120D',
  mouth: '#7A2B2B',
  cheek: '#F08A8A',
  spark: '#F2F7C6',
};

const HAIR: Px[] = [
  [5, 1], [8, 1], [10, 1],
  [4, 2, 8], [3, 3, 10],
  [3, 4, 2], [6, 4, 3], [10, 4, 3],
  [3, 5], [12, 5],
];

const FACE: Px[] = [
  [5, 4], [9, 4],
  [4, 5, 8, 5],
  [3, 6, 1, 2], [12, 6, 1, 2], // ears
  [7, 10, 2],                 // neck
];

const HOODIE: Px[] = [
  [4, 10, 3], [9, 10, 3],
  [3, 11, 10, 5],
];

const HOODIE_SHADE: Px[] = [
  [2, 12, 1, 4], [13, 12, 1, 4], // arms
  [3, 15, 10],
];

const EYES: Record<MiniAbdullahExpression, Px[]> = {
  friendly: [[6, 6, 1, 2], [9, 6, 1, 2]],
  curious: [[6, 5, 1, 3], [9, 5, 1, 3]],
  thinking: [[6, 6, 1, 2], [9, 6, 1, 2]],
  happy: [[5, 7], [6, 6], [7, 7], [8, 7], [9, 6], [10, 7]],
  empathetic: [[6, 7], [9, 7], [5, 6], [10, 6]],
};

const MOUTH: Record<MiniAbdullahExpression, Px[]> = {
  friendly: [[6, 8], [7, 9, 2], [9, 8]],
  curious: [[7, 8, 1, 2]],
  thinking: [[8, 9, 2]],
  happy: [[6, 8], [7, 8, 2, 2], [9, 8]],
  empathetic: [[6, 9], [7, 8, 2], [9, 9]],
};

const Pixels: React.FC<{ px: Px[]; fill: string; className?: string; opacity?: number }> = ({
  px,
  fill,
  className,
  opacity,
}) => (
  <g className={className} fill={fill} fillOpacity={opacity}>
    {px.map(([x, y, w = 1, h = 1], index) => (
      <rect key={index} x={x * 16} y={y * 16} width={w * 16} height={h * 16} />
    ))}
  </g>
);

/**
 * Mini Abdullah: a flat, pixel-art little brother in a jade hoodie.
 * Class names (character, eyes, pupils, mouth, sparkle) drive the CSS mood animations.
 */
export const MiniAbdullahAvatar: React.FC<MiniAbdullahAvatarProps> = ({ expression, className = '' }) => (
  <svg
    viewBox="0 0 256 256"
    aria-hidden="true"
    shapeRendering="crispEdges"
    className={`mini-abdullah-avatar mini-abdullah-avatar--${expression} ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="256" height="256" fill={C.bg} />

    <g className="mini-abdullah-avatar__character">
      <Pixels px={HOODIE} fill={C.hoodie} />
      <Pixels px={HOODIE_SHADE} fill={C.hoodieShade} />
      <Pixels px={[[7, 11, 1, 2], [9, 11, 1, 2]]} fill={C.string} />
      <Pixels px={FACE} fill={C.skin} />
      <Pixels px={[[4, 9, 8], [7, 10, 2]]} fill={C.skinShade} opacity={0.55} />
      <Pixels px={HAIR} fill={C.hair} />

      <g className="mini-abdullah-avatar__eyes">
        <Pixels px={EYES[expression]} fill={C.ink} className="mini-abdullah-avatar__pupils" />
      </g>
      <Pixels px={[[4, 8], [11, 8]]} fill={C.cheek} opacity={0.7} />
      <Pixels px={MOUTH[expression]} fill={C.mouth} className="mini-abdullah-avatar__mouth" />
    </g>

    <Pixels
      px={[[13, 1], [12, 2, 3], [13, 3]]}
      fill={C.spark}
      className="mini-abdullah-avatar__sparkle"
    />
    <Pixels
      px={[[1, 6]]}
      fill={C.hoodie}
      className="mini-abdullah-avatar__sparkle mini-abdullah-avatar__sparkle--delay"
    />
  </svg>
);
