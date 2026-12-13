import React, { useId } from 'react';

/**
 * Carved Royal Temple-Style Pillar (left or right side)
 * Recreates traditional Gujarati sandstone & gold-leaf wedding card pillars.
 */
export function TemplePillar({ side = 'left', className = '' }) {
  const uid = useId();
  const isRight = side === 'right';
  const goldId = `pillarGold-${side}-${uid}`;
  const shadowId = `pillarShadow-${side}-${uid}`;
  return (
    <svg
      viewBox="0 0 90 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${isRight ? '-scale-x-100' : ''} ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A7225" />
          <stop offset="28%" stopColor="#E6C97A" />
          <stop offset="55%" stopColor="#C69B45" />
          <stop offset="85%" stopColor="#E2C16E" />
          <stop offset="100%" stopColor="#8B631B" />
        </linearGradient>
        <linearGradient id={shadowId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#800020" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#5C0017" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#800020" stopOpacity="0.88" />
        </linearGradient>
      </defs>

      {/* Top Lotus Bracket Capital */}
      <path d="M4 0 H86 L78 24 H12 Z" fill={`url(#${goldId})`} />
      <path d="M10 24 H80 L72 48 H18 Z" fill={`url(#${shadowId})`} />
      <path d="M14 48 H76 L68 68 H22 Z" fill={`url(#${goldId})`} />
      {/* Scalloped lotus petals under capital */}
      <path
        d="M18 68 Q26 84 34 68 Q45 86 56 68 Q64 84 72 68"
        stroke="#800020"
        strokeWidth="2.5"
        fill="#E5C983"
      />
      <rect x="20" y="76" width="50" height="8" rx="3" fill={`url(#${goldId})`} />

      {/* Main Carved Fluted Shaft */}
      <rect x="24" y="84" width="42" height="466" fill={`url(#${goldId})`} />
      {/* Maroon recessed flute panels */}
      <rect x="30" y="96" width="6" height="442" rx="3" fill="#800020" fillOpacity="0.22" />
      <rect x="42" y="96" width="6" height="442" rx="3" fill="#800020" fillOpacity="0.3" />
      <rect x="54" y="96" width="6" height="442" rx="3" fill="#800020" fillOpacity="0.22" />

      {/* Ornamental mid-shaft bands */}
      {[175, 315, 455].map((y) => (
        <g key={y}>
          <rect x="19" y={y} width="52" height="14" rx="4" fill="#800020" />
          <rect x="21" y={y + 3} width="48" height="8" rx="2" fill={`url(#${goldId})`} />
          <circle cx="45" cy={y + 7} r="3" fill="#800020" />
        </g>
      ))}

      {/* Stepped Temple Base */}
      <rect x="18" y="550" width="54" height="10" rx="3" fill="#800020" />
      <path d="M16 560 H74 L80 584 H10 Z" fill={`url(#${goldId})`} />
      <path d="M10 584 H80 L84 610 H6 Z" fill={`url(#${shadowId})`} />
      <path d="M6 610 H84 L88 640 H2 Z" fill={`url(#${goldId})`} />
      <circle cx="45" cy="597" r="6" fill="#E6C97A" />
      <circle cx="45" cy="597" r="3" fill="#800020" />
    </svg>
  );
}

/**
 * Traditional Gujarati Mango-Leaf & Marigold Toran (Bandhanwar)
 */
export function MarigoldToran({ className = '' }) {
  const uid = useId();
  const orangeId = `marigoldOrange-${uid}`;
  const yellowId = `marigoldYellow-${uid}`;
  const leafId = `mangoLeaf-${uid}`;
  const leafCount = 13;
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 900 118"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          <radialGradient id={orangeId} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFD25A" />
            <stop offset="55%" stopColor="#F49D1A" />
            <stop offset="100%" stopColor="#C85E08" />
          </radialGradient>
          <radialGradient id={yellowId} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF08A" />
            <stop offset="60%" stopColor="#F5B82E" />
            <stop offset="100%" stopColor="#C88412" />
          </radialGradient>
          <linearGradient id={leafId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#487D4E" />
            <stop offset="55%" stopColor="#315B38" />
            <stop offset="100%" stopColor="#1E3D24" />
          </linearGradient>
        </defs>

        {/* Top Gold Embroidered Band */}
        <path
          d="M0 10 Q225 24 450 12 Q675 24 900 10"
          stroke="#800020"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M0 10 Q225 24 450 12 Q675 24 900 10"
          stroke="#C69B45"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          fill="none"
        />

        {/* Scalloped Festoon Marigold Swags */}
        {[0, 1, 2, 3].map((swagIdx) => {
          const xStart = swagIdx * 225;
          const xMid = xStart + 112.5;
          const xEnd = xStart + 225;
          return (
            <g key={swagIdx} className={swagIdx % 2 === 0 ? 'animate-sway' : 'animate-sway-delayed'}>
              <path
                d={`M${xStart + 6} 14 Q${xMid} 68 ${xEnd - 6} 14`}
                stroke="#C69B45"
                strokeWidth="2"
                fill="none"
              />
              {/* 5 flowers along each swag */}
              {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, fIdx) => {
                const x = (1 - t) * (1 - t) * (xStart + 6) + 2 * (1 - t) * t * xMid + t * t * (xEnd - 6);
                const y = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 68 + t * t * 14;
                const r = t === 0.5 ? 11.5 : 9;
                return (
                  <g key={fIdx}>
                    <circle
                      cx={x}
                      cy={y}
                      r={r}
                      fill={fIdx % 2 === 0 ? `url(#${orangeId})` : `url(#${yellowId})`}
                    />
                    <circle cx={x} cy={y} r={r * 0.42} fill="#800020" fillOpacity="0.25" />
                  </g>
                );
              })}
              {/* Hanging Crimson Tassel at Center of Each Swag */}
              <line x1={xMid} y1="45" x2={xMid} y2="82" stroke="#C69B45" strokeWidth="1.6" />
              <circle cx={xMid} cy="62" r="3" fill="#FFF5E6" stroke="#C69B45" strokeWidth="1" />
              <path d={`M${xMid - 5} 82 L${xMid + 5} 82 L${xMid + 8} 102 L${xMid - 8} 102 Z`} fill="#800020" />
              <circle cx={xMid} cy="82" r="4" fill="#C69B45" />
            </g>
          );
        })}

        {/* Mango Leaves Behind the Garland */}
        {Array.from({ length: leafCount }).map((_, idx) => {
          const x = 35 + idx * 69;
          return (
            <g key={idx} transform={`translate(${x}, 14)`}>
              <path
                d="M0 0 C-10 18 -9 38 0 54 C9 38 10 18 0 0 Z"
                fill={`url(#${leafId})`}
                opacity="0.92"
              />
              <path d="M0 4 L0 48" stroke="#85B68B" strokeWidth="0.9" opacity="0.6" />
            </g>
          );
        })}

        {/* Anchor Marigold Rosettes at Pillars/Join Points */}
        {[12, 225, 450, 675, 888].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="16" r="13" fill={`url(#${orangeId})`} />
            <circle cx={cx} cy="16" r="6" fill="#800020" />
            <circle cx={cx} cy="16" r="2.5" fill="#E5C983" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Vertical Hanging Marigold & Jasmine Garland (side decoration)
 */
export function HangingMarigoldGarland({ className = '', length = 5 }) {
  const uid = useId();
  const gradId = `hangMarigold-${uid}`;
  const height = length * 42 + 40;
  return (
    <svg
      viewBox={`0 0 44 ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-sway pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="55%" stopColor="#F59E1B" />
          <stop offset="100%" stopColor="#C45A07" />
        </radialGradient>
      </defs>
      <line x1="22" y1="0" x2="22" y2={height - 24} stroke="#C69B45" strokeWidth="1.6" />
      {Array.from({ length }).map((_, idx) => {
        const y = 20 + idx * 42;
        return (
          <g key={idx}>
            <circle cx="22" cy={y} r="12" fill={`url(#${gradId})`} />
            <circle cx="22" cy={y} r="4.5" fill="#C85E08" fillOpacity="0.45" />
            {/* Jasmine pearl bead */}
            <circle cx="22" cy={y + 21} r="3.5" fill="#FFF5E6" stroke="#C69B45" strokeWidth="1" />
          </g>
        );
      })}
      {/* Golden Bell / Ghungroo at bottom */}
      <path
        d={`M14 ${height - 24} Q22 ${height - 30} 30 ${height - 24} L33 ${height - 10} L11 ${height - 10} Z`}
        fill="#C69B45"
      />
      <circle cx="22" cy={height - 6} r="3.5" fill="#800020" />
    </svg>
  );
}

/**
 * Auspicious Traditional Brass Kalash with Coconut, Mango Leaves & Banana Leaf Backdrop
 */
export function KalashAndBananaLeaf({ flip = false, className = '' }) {
  const uid = useId();
  const leafGradId = `bananaLeafGrad-${uid}`;
  const brassId = `brassKalash-${uid}`;
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${flip ? '-scale-x-100' : ''} pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A8051" />
          <stop offset="55%" stopColor="#315B38" />
          <stop offset="100%" stopColor="#1D3A22" />
        </linearGradient>
        <linearGradient id={brassId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5DE93" />
          <stop offset="42%" stopColor="#C69B45" />
          <stop offset="100%" stopColor="#855E19" />
        </linearGradient>
      </defs>

      {/* Lush Banana Leaf Behind Kalash */}
      <path
        d="M36 164 C10 120 12 52 54 14 C72 48 76 112 56 164 Z"
        fill={`url(#${leafGradId})`}
        opacity="0.92"
      />
      <path d="M52 22 C44 68 42 122 48 162" stroke="#7EB284" strokeWidth="1.5" opacity="0.65" />
      <path
        d="M44 166 C2 138 -4 88 20 52 C42 78 56 120 52 166 Z"
        fill="#2A4F30"
        opacity="0.82"
      />

      {/* Mango Leaves Emerging from Kalash Rim */}
      <g transform="translate(104, 72)">
        <path d="M-4 6 C-26 -14 -34 -34 -22 -46 C-8 -30 0 -10 -4 6 Z" fill="#315B38" />
        <path d="M0 4 C-8 -22 -4 -44 8 -54 C14 -32 10 -12 0 4 Z" fill="#42764A" />
        <path d="M6 6 C14 -16 32 -30 44 -28 C36 -10 22 2 6 6 Z" fill="#315B38" />
        <path d="M10 10 C28 -2 46 -6 52 6 C36 14 20 16 10 10 Z" fill="#274B2D" />
      </g>

      {/* Sacred Coconut */}
      <ellipse cx="108" cy="64" rx="17" ry="20" fill="#7D4927" />
      <path d="M98 52 Q108 60 118 52" stroke="#5A3218" strokeWidth="1.5" fill="none" />
      {/* Sacred Kumkum Tilak on Coconut */}
      <circle cx="108" cy="61" r="3" fill="#B91C1C" />

      {/* Kalash Rim & Neck */}
      <ellipse cx="108" cy="79" rx="22" ry="6" fill={`url(#${brassId})`} stroke="#855E19" strokeWidth="1" />
      <path d="M91 81 L95 96 L121 96 L125 81 Z" fill={`url(#${brassId})`} />

      {/* Kalash Round Brass Body */}
      <path
        d="M95 96 C66 106 66 146 86 158 L130 158 C150 146 150 106 121 96 Z"
        fill={`url(#${brassId})`}
      />
      {/* Red & Gold Sacred Nada-Chhadi Thread & Swastik Motif */}
      <path d="M77 122 Q108 130 139 122" stroke="#800020" strokeWidth="3.2" fill="none" />
      <path d="M77 126 Q108 134 139 126" stroke="#F5DE93" strokeWidth="1.2" fill="none" />
      <circle cx="108" cy="136" r="5" fill="#800020" />
      <circle cx="108" cy="136" r="2" fill="#FFF5E6" />

      {/* Kalash Foot */}
      <path d="M88 158 L82 168 L134 168 L128 158 Z" fill="#855E19" />
    </svg>
  );
}

/**
 * Ornate Royal Scalloped Mandap Arch Border
 */
export function MandapArchHeader({ className = '' }) {
  const uid = useId();
  const archGoldId = `archGold-${uid}`;
  return (
    <svg
      viewBox="0 0 800 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={archGoldId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A7225" />
          <stop offset="30%" stopColor="#E5C983" />
          <stop offset="50%" stopColor="#C69B45" />
          <stop offset="70%" stopColor="#E5C983" />
          <stop offset="100%" stopColor="#9A7225" />
        </linearGradient>
      </defs>
      {/* Outer Royal Maroon Spandrel */}
      <path
        d="M0 0 H800 V110 C740 110 700 72 640 72 C580 72 540 34 400 16 C260 34 220 72 160 72 C100 72 60 110 0 110 Z"
        fill="#800020"
        fillOpacity="0.93"
      />
      {/* Gold Inner Scalloped Arch Trim */}
      <path
        d="M0 110 C60 110 100 72 160 72 C220 72 260 34 400 16 C540 34 580 72 640 72 C700 72 740 110 800 110"
        stroke={`url(#${archGoldId})`}
        strokeWidth="5"
        fill="none"
      />
      <path
        d="M0 102 C56 102 96 64 156 64 C216 64 256 27 400 9 C544 27 584 64 644 64 C704 64 744 102 800 102"
        stroke="#E5C983"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        fill="none"
        opacity="0.7"
      />
      {/* Top Apex Kalash Finial */}
      <circle cx="400" cy="18" r="7" fill="#E5C983" />
      <circle cx="400" cy="18" r="3" fill="#800020" />
    </svg>
  );
}

/**
 * Section Lotus & Gold Filigree Divider
 */
export function FloralDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#C69B45] to-[#C69B45]" />
      <svg viewBox="0 0 76 32" className="w-16 h-7 shrink-0" fill="none">
        <path
          d="M38 4 C42 12 45 18 38 26 C31 18 34 12 38 4 Z"
          fill="#800020"
          stroke="#C69B45"
          strokeWidth="1.2"
        />
        <path
          d="M38 25 C46 21 53 16 56 10 C48 11 42 15 38 25 Z"
          fill="#C69B45"
        />
        <path
          d="M38 25 C30 21 23 16 20 10 C28 11 34 15 38 25 Z"
          fill="#C69B45"
        />
        <circle cx="10" cy="16" r="2.2" fill="#315B38" />
        <circle cx="66" cy="16" r="2.2" fill="#315B38" />
      </svg>
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#C69B45] to-[#C69B45]" />
    </div>
  );
}
