import React, { useId } from 'react';

export type MiniAbdullahExpression = 'friendly' | 'curious' | 'thinking' | 'happy' | 'empathetic';

interface MiniAbdullahAvatarProps {
  expression: MiniAbdullahExpression;
  className?: string;
}

/** Scalloped "spark" body: nine soft lobes, generated once from r = 80 + 8.5·cos(9θ). */
const BODY_PATH = 'M208.0 136.0 L205.8 138.2 L203.6 140.2 L201.7 142.2 L200.1 144.1 L199.0 146.0 L198.4 147.9 L198.3 149.9 L198.7 152.1 L199.5 154.4 L200.6 156.9 L201.9 159.5 L203.2 162.3 L204.4 165.1 L205.4 168.0 L206.0 170.9 L206.1 173.6 L205.6 176.2 L204.6 178.5 L203.1 180.5 L201.0 182.1 L198.5 183.4 L195.6 184.3 L192.5 184.9 L189.3 185.4 L186.1 185.7 L183.1 185.9 L180.3 186.2 L177.8 186.7 L175.7 187.5 L174.0 188.6 L172.5 190.1 L171.4 191.9 L170.4 194.2 L169.6 196.8 L168.8 199.6 L168.0 202.5 L167.0 205.5 L165.8 208.3 L164.3 210.8 L162.6 213.0 L160.6 214.7 L158.3 215.8 L155.7 216.4 L153.1 216.3 L150.3 215.8 L147.4 214.7 L144.6 213.3 L141.9 211.6 L139.3 209.9 L136.8 208.2 L134.4 206.8 L132.2 205.6 L130.1 204.9 L128.0 204.6 L125.9 204.9 L123.8 205.6 L121.6 206.8 L119.2 208.2 L116.7 209.9 L114.1 211.6 L111.4 213.3 L108.6 214.7 L105.7 215.8 L102.9 216.3 L100.3 216.4 L97.7 215.8 L95.4 214.7 L93.4 213.0 L91.7 210.8 L90.2 208.3 L89.0 205.5 L88.0 202.5 L87.2 199.6 L86.4 196.8 L85.6 194.2 L84.6 191.9 L83.5 190.1 L82.0 188.6 L80.3 187.5 L78.2 186.7 L75.7 186.2 L72.9 185.9 L69.9 185.7 L66.7 185.4 L63.5 184.9 L60.4 184.3 L57.5 183.4 L55.0 182.1 L52.9 180.5 L51.4 178.5 L50.4 176.2 L49.9 173.6 L50.0 170.9 L50.6 168.0 L51.6 165.1 L52.8 162.3 L54.1 159.5 L55.4 156.9 L56.5 154.4 L57.3 152.1 L57.7 149.9 L57.6 147.9 L57.0 146.0 L55.9 144.1 L54.3 142.2 L52.4 140.2 L50.2 138.2 L48.0 136.0 L45.8 133.7 L43.9 131.3 L42.3 128.8 L41.2 126.3 L40.7 123.7 L40.8 121.2 L41.6 118.9 L43.0 116.7 L44.9 114.6 L47.3 112.8 L50.0 111.2 L52.8 109.7 L55.7 108.4 L58.4 107.2 L60.9 106.0 L63.1 104.7 L64.8 103.3 L66.1 101.7 L66.9 99.8 L67.3 97.7 L67.4 95.3 L67.2 92.6 L67.0 89.7 L66.7 86.6 L66.6 83.5 L66.7 80.5 L67.2 77.6 L68.0 75.0 L69.4 72.7 L71.1 70.9 L73.3 69.6 L75.8 68.7 L78.7 68.4 L81.7 68.4 L84.8 68.8 L88.0 69.5 L91.1 70.3 L94.0 71.0 L96.7 71.6 L99.2 72.0 L101.5 72.0 L103.5 71.5 L105.4 70.6 L107.2 69.2 L108.9 67.4 L110.5 65.2 L112.3 62.9 L114.1 60.4 L116.1 57.9 L118.2 55.7 L120.5 53.7 L122.9 52.3 L125.4 51.4 L128.0 51.0 L130.6 51.4 L133.1 52.3 L135.5 53.7 L137.8 55.7 L139.9 57.9 L141.9 60.4 L143.7 62.9 L145.5 65.2 L147.1 67.4 L148.8 69.2 L150.6 70.6 L152.5 71.5 L154.5 72.0 L156.8 72.0 L159.3 71.6 L162.0 71.0 L164.9 70.3 L168.0 69.5 L171.2 68.8 L174.3 68.4 L177.3 68.4 L180.2 68.7 L182.7 69.6 L184.9 70.9 L186.6 72.7 L188.0 75.0 L188.8 77.6 L189.3 80.5 L189.4 83.5 L189.3 86.6 L189.0 89.7 L188.8 92.6 L188.6 95.3 L188.7 97.7 L189.1 99.8 L189.9 101.7 L191.2 103.3 L192.9 104.7 L195.1 106.0 L197.6 107.2 L200.3 108.4 L203.2 109.7 L206.0 111.2 L208.7 112.8 L211.1 114.6 L213.0 116.7 L214.4 118.9 L215.2 121.2 L215.3 123.7 L214.8 126.3 L213.7 128.8 L212.1 131.3 L210.2 133.7Z';

/**
 * Mini Abdullah: a chunky cobalt spark with a face. Classes on the groups
 * (character, eyes, pupils, mouth, sparkle) drive the CSS mood animations.
 */
export const MiniAbdullahAvatar: React.FC<MiniAbdullahAvatarProps> = ({ expression, className = '' }) => {
  const id = useId().replace(/:/g, '');
  const shadeId = `mini-spark-shade-${id}`;
  const curious = expression === 'curious' || expression === 'thinking';

  return (
    <svg
      viewBox="0 0 256 256"
      aria-hidden="true"
      className={`mini-abdullah-avatar mini-abdullah-avatar--${expression} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={shadeId} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#4A63FF" />
          <stop offset="1" stopColor="#1F35CF" />
        </radialGradient>
      </defs>

      <rect width="256" height="256" fill="#E6EAFF" />
      <ellipse cx="128" cy="243" rx="70" ry="8" fill="#141414" fillOpacity=".12" />

      <g className="mini-abdullah-avatar__character">
        {/* inner group carries the scale so the CSS bob animation can own `transform` */}
        <g transform="translate(128 140) scale(1.16) translate(-128 -136)">
        <path d={BODY_PATH} fill={`url(#${shadeId})`} />
        {/* soft highlight */}
        <path d="M84 96c10-16 26-25 44-27" stroke="#fff" strokeOpacity=".35" strokeLinecap="round" strokeWidth="7" fill="none" />

        {/* brows */}
        <g fill="none" stroke="#0E1A66" strokeLinecap="round" strokeWidth="5">
          {expression === 'empathetic' ? (
            <>
              <path d="M90 108l18 5" />
              <path d="M166 108l-18 5" />
            </>
          ) : curious ? (
            <>
              <path d="M90 104c6-5 13-6 20-3" />
              <path d="M146 112c6-2 13-2 20 1" />
            </>
          ) : (
            <>
              <path d="M90 108c6-5 13-5 20-1" />
              <path d="M146 107c7-4 14-4 20 1" />
            </>
          )}
        </g>

        {/* eyes */}
        <g className="mini-abdullah-avatar__eyes">
          <ellipse cx="102" cy="132" rx="12" ry={curious ? 16 : 14} fill="#fff" />
          <ellipse cx="154" cy="132" rx="12" ry={curious ? 16 : 14} fill="#fff" />
          <g className="mini-abdullah-avatar__pupils" fill="#0E1A66">
            <circle cx={curious ? 106 : 104} cy={curious ? 128 : 134} r="6.5" />
            <circle cx={curious ? 158 : 156} cy={curious ? 128 : 134} r="6.5" />
            <circle cx={curious ? 108 : 106} cy={curious ? 125 : 131} r="2" fill="#fff" />
            <circle cx={curious ? 160 : 158} cy={curious ? 125 : 131} r="2" fill="#fff" />
          </g>
        </g>

        {/* cheeks */}
        <ellipse cx="84" cy="158" rx="10" ry="6" fill="#D6F53F" fillOpacity=".85" />
        <ellipse cx="172" cy="158" rx="10" ry="6" fill="#D6F53F" fillOpacity=".85" />

        {/* mouth */}
        {expression === 'happy' ? (
          <path
            className="mini-abdullah-avatar__mouth"
            d="M108 158c6 18 34 18 40 0Z"
            fill="#0E1A66"
            stroke="#0E1A66"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        ) : curious ? (
          <ellipse className="mini-abdullah-avatar__mouth" cx="130" cy="164" rx="6" ry="7" fill="#0E1A66" />
        ) : expression === 'empathetic' ? (
          <path className="mini-abdullah-avatar__mouth" d="M114 168c9-8 19-8 28 0" stroke="#0E1A66" strokeLinecap="round" strokeWidth="5" fill="none" />
        ) : (
          <path className="mini-abdullah-avatar__mouth" d="M112 158c9 11 23 11 32 0" stroke="#0E1A66" strokeLinecap="round" strokeWidth="5" fill="none" />
        )}
        </g>
      </g>

      {/* sparkles */}
      <path
        className="mini-abdullah-avatar__sparkle"
        d="M214 22c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16Z"
        fill="#D6F53F"
        stroke="#141414"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle className="mini-abdullah-avatar__sparkle mini-abdullah-avatar__sparkle--delay" cx="30" cy="40" r="6" fill="#2741E8" />
    </svg>
  );
};
