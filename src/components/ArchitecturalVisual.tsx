import React from 'react';
import type { ArtworkVariant } from '../config/studioConfig';

interface ArchitecturalVisualProps {
  variant: ArtworkVariant;
  mode?: 'after' | 'before';
  className?: string;
  label?: string;
}

export const ArchitecturalVisual: React.FC<ArchitecturalVisualProps> = ({
  variant,
  mode = 'after',
  className = '',
  label,
}) => {
  const isBefore = mode === 'before';

  // Color palette tokens: Before uses cold architectural survey greys/drafting lines; After uses warm sunlit ivory/beige/taupe/oak
  const bgPrimary = isBefore ? '#DFE1E3' : '#EFE9DF';
  const bgWall = isBefore ? '#EBECED' : '#F7F5F0';
  const floorTone = isBefore ? '#C9CCCF' : '#D9CCB9';
  const stoneTone = isBefore ? '#B6B9BD' : '#CFC3B2';
  const timberTone = isBefore ? '#9DA1A6' : '#B69977';
  const darkTimber = isBefore ? '#7C8085' : '#6A543E';
  const strokeColor = isBefore ? '#5C6066' : '#252525';
  const softStroke = isBefore ? 'rgba(92,96,102,0.28)' : 'rgba(37,37,37,0.18)';
  const accentWarm = isBefore ? '#A6AAAF' : '#A99B8A';

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: bgPrimary }}
      aria-label={label || `${variant} architectural study`}
    >
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={`sun-${variant}-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isBefore ? '#F3F4F5' : '#FFFDF8'} stopOpacity="0.95" />
            <stop offset="65%" stopColor={bgPrimary} stopOpacity="0.4" />
            <stop offset="100%" stopColor={floorTone} stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`beam-${variant}-${mode}`} x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={isBefore ? '#FFFFFF' : '#FFF8EB'} stopOpacity={isBefore ? '0.18' : '0.52'} />
            <stop offset="100%" stopColor={bgPrimary} stopOpacity="0" />
          </linearGradient>
          <pattern id={`grid-${variant}-${mode}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={softStroke} strokeWidth="0.7" />
          </pattern>
        </defs>

        {/* Base backdrop */}
        <rect width="800" height="600" fill={bgWall} />
        <rect width="800" height="600" fill={`url(#sun-${variant}-${mode})`} />

        {/* Survey blueprint grid for Before or Space-Plan variants */}
        {(isBefore || variant === 'space-plan' || variant === 'render-wireframe' || variant === 'renovation-section') && (
          <rect width="800" height="600" fill={`url(#grid-${variant}-${mode})`} opacity={isBefore ? 0.65 : 0.45} />
        )}

        {/* Room horizon & floor plane */}
        <polygon points="0,440 800,440 800,600 0,600" fill={floorTone} />
        <line x1="0" y1="440" x2="800" y2="440" stroke={softStroke} strokeWidth="1.2" />

        {/* Variant-specific architectural elevations */}
        {(variant === 'bath-spa') && (
          <g>
            {/* Skylight beam */}
            <polygon points="220,0 580,0 710,600 120,600" fill={`url(#beam-${variant}-${mode})`} />
            {/* Stone slab wall panels */}
            <rect x="80" y="70" width="640" height="370" fill={isBefore ? '#E3E5E7' : '#EAE3D8'} stroke={softStroke} strokeWidth="1" />
            {!isBefore && (
              <>
                <line x1="290" y1="70" x2="290" y2="440" stroke={softStroke} strokeWidth="1" />
                <line x1="510" y1="70" x2="510" y2="440" stroke={softStroke} strokeWidth="1" />
              </>
            )}
            {/* Freestanding stone soaking vessel or old tub */}
            {isBefore ? (
              <g>
                <rect x="130" y="335" width="260" height="105" fill="#CFD2D6" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <rect x="470" y="295" width="190" height="145" fill="#D5D8DC" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <rect x="495" y="135" width="140" height="120" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="5 4" />
                <text x="515" y="200" fontSize="11" fill={strokeColor} fontFamily="monospace">EXISTING MIRROR</text>
              </g>
            ) : (
              <g>
                {/* Arched shower alcove */}
                <path d="M 120 440 L 120 190 A 85 85 0 0 1 290 190 L 290 440 Z" fill={stoneTone} stroke={strokeColor} strokeWidth="1" opacity="0.85" />
                {/* Monolithic stone soaking tub */}
                <path d="M 355 340 L 675 340 Q 675 435 615 440 L 415 440 Q 355 435 355 340 Z" fill="#F5F2EB" stroke={strokeColor} strokeWidth="1.2" />
                {/* Floating travertine vanity */}
                <rect x="380" y="235" width="240" height="44" fill={stoneTone} stroke={strokeColor} strokeWidth="1.1" />
                {/* Tall arched mirror */}
                <path d="M 455 215 L 455 125 A 45 45 0 0 1 545 125 L 545 215 Z" fill="#F9F7F3" stroke={strokeColor} strokeWidth="1.1" />
                <circle cx="205" cy="155" r="7" fill="none" stroke={strokeColor} strokeWidth="1.2" />
              </g>
            )}
          </g>
        )}

        {(variant === 'kitchen-monolith') && (
          <g>
            {/* Tall fluted cabinetry wall */}
            <rect x="90" y="65" width="620" height="375" fill={isBefore ? '#E4E6E8' : '#E7DFD3'} stroke={softStroke} strokeWidth="1" />
            {isBefore ? (
              <g>
                <rect x="115" y="95" width="210" height="135" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="5 4" />
                <rect x="345" y="95" width="210" height="135" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="5 4" />
                <rect x="115" y="295" width="440" height="145" fill="#CFD3D7" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <text x="145" y="165" fontSize="11" fill={strokeColor} fontFamily="monospace">UPPER CABINET DEMO</text>
              </g>
            ) : (
              <g>
                {/* Fluted oak towers */}
                <rect x="110" y="80" width="165" height="360" fill={timberTone} stroke={strokeColor} strokeWidth="1" opacity="0.82" />
                <rect x="525" y="80" width="165" height="360" fill={timberTone} stroke={strokeColor} strokeWidth="1" opacity="0.82" />
                {Array.from({ length: 10 }).map((_, idx) => (
                  <line key={idx} x1={125 + idx * 15} y1="80" x2={125 + idx * 15} y2="440" stroke={darkTimber} strokeWidth="0.6" opacity="0.45" />
                ))}
                {/* Stone backsplash niche */}
                <rect x="275" y="135" width="250" height="165" fill={stoneTone} stroke={strokeColor} strokeWidth="1" />
                {/* Monolithic waterfall island */}
                <rect x="175" y="320" width="450" height="145" fill="#EFEAE1" stroke={strokeColor} strokeWidth="1.2" />
                <line x1="175" y1="342" x2="625" y2="342" stroke={strokeColor} strokeWidth="0.9" />
                {/* Brass gooseneck faucet */}
                <path d="M 400 320 L 400 282 A 16 16 0 0 1 432 282 L 432 292" fill="none" stroke={darkTimber} strokeWidth="2.2" />
              </g>
            )}
          </g>
        )}

        {(variant === 'bedroom-japandi' || variant === 'scandinavian-hearth') && (
          <g>
            <polygon points="90,0 410,0 640,600 180,600" fill={`url(#beam-${variant}-${mode})`} />
            {isBefore ? (
              <g>
                <rect x="240" y="135" width="320" height="190" fill="#CFD3D8" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <rect x="175" y="345" width="450" height="95" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <text x="330" y="230" fontSize="11" fill={strokeColor} fontFamily="monospace">AS-BUILT SHELL</text>
              </g>
            ) : (
              <g>
                {/* Wide window drapery */}
                <rect x="75" y="45" width="165" height="395" fill="#F5F2EB" stroke={softStroke} strokeWidth="1" />
                {Array.from({ length: 7 }).map((_, idx) => (
                  <line key={idx} x1={92 + idx * 22} y1="45" x2={92 + idx * 22} y2="440" stroke={softStroke} strokeWidth="0.9" />
                ))}
                {/* Limewash accent wall & framed abstract piece */}
                <rect x="335" y="115" width="190" height="125" fill="#FAF8F3" stroke={strokeColor} strokeWidth="1" />
                <path d="M 380 205 Q 430 140 485 190" fill="none" stroke={accentWarm} strokeWidth="2.5" />
                {/* Low-profile bed platform */}
                <rect x="260" y="275" width="340" height="105" rx="4" fill="#F7F5F0" stroke={strokeColor} strokeWidth="1.2" />
                <rect x="245" y="365" width="370" height="75" fill="#E6DFD3" stroke={strokeColor} strokeWidth="1.1" />
                {/* Floating walnut nightstands */}
                <rect x="175" y="330" width="60" height="32" fill={darkTimber} />
                <rect x="625" y="330" width="60" height="32" fill={darkTimber} />
              </g>
            )}
          </g>
        )}

        {(variant === 'office-executive' || variant === 'commercial-gallery') && (
          <g>
            {isBefore ? (
              <g>
                <rect x="90" y="140" width="620" height="300" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="6 4" />
                <line x1="295" y1="140" x2="295" y2="440" stroke={strokeColor} strokeWidth="1" strokeDasharray="4 4" />
                <line x1="505" y1="140" x2="505" y2="440" stroke={strokeColor} strokeWidth="1" strokeDasharray="4 4" />
                <text x="315" y="280" fontSize="11" fill={strokeColor} fontFamily="monospace">LEGACY PARTITION GRID</text>
              </g>
            ) : (
              <g>
                {/* Acoustic library grid */}
                <rect x="90" y="75" width="620" height="365" fill="#EFEAE1" stroke={softStroke} strokeWidth="1" />
                {Array.from({ length: 5 }).map((_, i) => (
                  <rect
                    key={i}
                    x={120 + i * 114}
                    y="105"
                    width="96"
                    height="250"
                    fill="#E5DDD0"
                    stroke={strokeColor}
                    strokeWidth="0.9"
                  />
                ))}
                {/* Monolithic stone conference / gallery table */}
                <rect x="195" y="365" width="410" height="32" fill={stoneTone} stroke={strokeColor} strokeWidth="1.2" />
                <rect x="250" y="397" width="48" height="78" fill={darkTimber} />
                <rect x="502" y="397" width="48" height="78" fill={darkTimber} />
                {/* Pendant linear light */}
                <line x1="400" y1="0" x2="400" y2="185" stroke={strokeColor} strokeWidth="1" />
                <line x1="255" y1="185" x2="545" y2="185" stroke={strokeColor} strokeWidth="3" />
              </g>
            )}
          </g>
        )}

        {(variant === 'apartment-loft' || variant === 'villa-courtyard' || variant === 'classic-molding' || variant === 'industrial-atelier') && (
          <g>
            <polygon points="150,0 650,0 780,600 20,600" fill={`url(#beam-${variant}-${mode})`} />
            {isBefore ? (
              <g>
                <rect x="120" y="95" width="560" height="345" fill="none" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="120" y1="95" x2="680" y2="440" stroke={softStroke} strokeWidth="1" />
                <line x1="680" y1="95" x2="120" y2="440" stroke={softStroke} strokeWidth="1" />
                <text x="320" y="265" fontSize="11" fill={strokeColor} fontFamily="monospace">STRUCTURAL SURVEY</text>
              </g>
            ) : (
              <g>
                {/* Three grand architectural arches */}
                <path d="M 110 440 L 110 185 A 75 75 0 0 1 260 185 L 260 440 Z" fill="#FAF8F4" stroke={strokeColor} strokeWidth="1.1" />
                <path d="M 325 440 L 325 165 A 75 75 0 0 1 475 165 L 475 440 Z" fill="#FAF8F4" stroke={strokeColor} strokeWidth="1.1" />
                <path d="M 540 440 L 540 185 A 75 75 0 0 1 690 185 L 690 440 Z" fill="#FAF8F4" stroke={strokeColor} strokeWidth="1.1" />
                {/* Sculptural curved lounge */}
                <path d="M 225 405 Q 400 365 575 405 L 575 462 L 225 462 Z" fill="#F7F5F0" stroke={strokeColor} strokeWidth="1.2" />
                <rect x="335" y="472" width="130" height="36" fill={stoneTone} stroke={strokeColor} strokeWidth="1.1" />
              </g>
            )}
          </g>
        )}

        {(variant === 'space-plan' || variant === 'render-wireframe' || variant === 'furniture-curation' || variant === 'renovation-section' || variant === 'turnkey-elevation' || variant === 'concept-moodboard' || variant === 'living-arch' || variant === 'foyer-stair') && (
          <g>
            {/* Architectural elevation & tactile material plate */}
            <rect x="75" y="65" width="650" height="375" fill="#F6F3ED" stroke={softStroke} strokeWidth="1" />
            <path d="M 135 440 L 135 200 A 110 110 0 0 1 355 200 L 355 440" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="420" y="120" width="235" height="165" fill="#EAE3D8" stroke={strokeColor} strokeWidth="1" />
            {/* Material swatch blocks */}
            <rect x="440" y="315" width="58" height="58" fill={stoneTone} stroke={strokeColor} strokeWidth="0.9" />
            <rect x="510" y="315" width="58" height="58" fill={timberTone} stroke={strokeColor} strokeWidth="0.9" />
            <rect x="580" y="315" width="58" height="58" fill={darkTimber} stroke={strokeColor} strokeWidth="0.9" />
            {/* Dimension lines */}
            <line x1="135" y1="478" x2="655" y2="478" stroke={strokeColor} strokeWidth="0.8" opacity="0.6" />
            <line x1="135" y1="472" x2="135" y2="484" stroke={strokeColor} strokeWidth="0.8" opacity="0.6" />
            <line x1="655" y1="472" x2="655" y2="484" stroke={strokeColor} strokeWidth="0.8" opacity="0.6" />
            <circle cx="245" cy="275" r="44" fill="none" stroke={accentWarm} strokeWidth="1.2" />
          </g>
        )}

        {/* Fine architectural scale tick */}
        <g opacity="0.55">
          <text
            x="40"
            y="565"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="2"
            fill={strokeColor}
          >
            {isBefore ? 'EXISTING CONDITION · SURVEY ELEVATION' : 'ATELIER STUDY · SCALE 1:50'}
          </text>
        </g>
      </svg>
    </div>
  );
};
