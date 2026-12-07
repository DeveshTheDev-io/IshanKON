import { ArchitecturalProject } from '../data/studioData';

interface SceneArtworkProps {
  project: ArchitecturalProject;
  mode?: 'after' | 'before';
  className?: string;
}

export function ArchitecturalSceneArtwork({
  project,
  mode = 'after',
  className = 'w-full h-full',
}: SceneArtworkProps) {
  const isBefore = mode === 'before';
  const { primary, secondary, accent, ambient } = project.palette;

  const skyTop = isBefore ? '#2B2B2D' : '#211811';
  const skyBottom = isBefore ? '#525256' : ambient;
  const wallFill = isBefore ? '#8A8985' : secondary;
  const frameStroke = isBefore ? '#4B4B4E' : primary;
  const glowFill = isBefore ? '#6A6A6E' : accent;

  return (
    <svg
      viewBox="0 0 800 520"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${project.title} — ${isBefore ? 'Raw structural shell' : 'Completed architectural design'}`}
    >
      <defs>
        <linearGradient id={`sky-${project.id}-${mode}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="65%" stopColor={isBefore ? '#424246' : '#6D4B28'} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id={`glow-${project.id}-${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isBefore ? '#757579' : '#FFD48C'} stopOpacity={isBefore ? '0.2' : '0.85'} />
          <stop offset="100%" stopColor={glowFill} stopOpacity={isBefore ? '0.1' : '0.35'} />
        </linearGradient>
        <linearGradient id={`glass-${project.id}-${mode}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isBefore ? '#6B7280' : '#FFE4B5'} stopOpacity={isBefore ? '0.18' : '0.52'} />
          <stop offset="100%" stopColor={isBefore ? '#374151' : '#C8923A'} stopOpacity={isBefore ? '0.12' : '0.2'} />
        </linearGradient>
      </defs>

      {/* Atmospheric Backdrop */}
      <rect width="800" height="520" fill={`url(#sky-${project.id}-${mode})`} />

      {/* Ground Plinth & Courtyard Horizon */}
      <rect x="0" y="388" width="800" height="132" fill={isBefore ? '#3B3B3E' : '#18130F'} />
      <polygon
        points="0,420 800,395 800,520 0,520"
        fill={isBefore ? '#4A4A4E' : '#261D15'}
      />

      {/* Scene Variants */}
      {project.sceneStyle === 'cantilever_villa' && (
        <g>
          {/* Reflecting Pool */}
          <polygon
            points="430,428 760,418 790,485 400,485"
            fill={isBefore ? '#383A3E' : '#1F3A40'}
            stroke={frameStroke}
            strokeWidth="2"
          />
          {!isBefore && (
            <polygon points="445,440 740,432 752,468 425,468" fill="#E8B86B" opacity="0.22" />
          )}

          {/* Ground Floor Structure */}
          <rect x="115" y="235" width="490" height="165" fill={wallFill} />
          <rect x="210" y="245" width="320" height="150" fill={`url(#glow-${project.id}-${mode})`} />
          <rect x="210" y="245" width="320" height="150" fill={`url(#glass-${project.id}-${mode})`} />

          {/* Mullions */}
          {[210, 290, 370, 450, 530].map((x) => (
            <line key={x} x1={x} y1="245" x2={x} y2="395" stroke={frameStroke} strokeWidth="4" />
          ))}

          {/* Upper Cantilevered Floor Slab */}
          <polygon points="95,222 650,210 665,244 95,248" fill={isBefore ? '#757577' : '#F4EFE5'} />
          <rect x="155" y="96" width="470" height="120" fill={`url(#glow-${project.id}-${mode})`} />
          <rect x="155" y="96" width="470" height="120" fill={`url(#glass-${project.id}-${mode})`} />

          {/* Upper Glass Balcony */}
          <rect x="145" y="182" width="495" height="38" fill={isBefore ? 'none' : '#E8F1F2'} opacity="0.26" />
          <line x1="145" y1="182" x2="640" y2="182" stroke={isBefore ? '#5E5E62' : accent} strokeWidth="3" />

          {/* Right Vertical Burma Teak Louvers */}
          {Array.from({ length: 11 }).map((_, idx) => (
            <rect
              key={idx}
              x={548 + idx * 11}
              y="98"
              width="5"
              height="295"
              fill={isBefore ? '#5C5C60' : '#7D4F2D'}
            />
          ))}

          {/* Cantilevered Roof */}
          <polygon points="82,76 678,66 688,98 82,102" fill={isBefore ? '#6A6A6E' : '#F7F2E8'} />
          {!isBefore && (
            <line x1="120" y1="103" x2="640" y2="99" stroke="#FFD68A" strokeWidth="3" opacity="0.85" />
          )}

          {/* Hanging Brass Lanterns */}
          {!isBefore && (
            <g>
              <line x1="142" y1="102" x2="142" y2="148" stroke={accent} strokeWidth="2" />
              <ellipse cx="142" cy="158" rx="9" ry="13" fill="#FFD17C" stroke={accent} strokeWidth="2" />
              <line x1="172" y1="101" x2="172" y2="136" stroke={accent} strokeWidth="1.5" />
              <ellipse cx="172" cy="144" rx="7" ry="10" fill="#FFD17C" stroke={accent} strokeWidth="1.5" />
            </g>
          )}
        </g>
      )}

      {project.sceneStyle === 'brass_penthouse' && (
        <g>
          {/* Coastal Horizon */}
          <rect x="70" y="65" width="660" height="325" fill={wallFill} />
          <rect x="115" y="95" width="570" height="260" fill={`url(#glass-${project.id}-${mode})`} />
          {/* Curved Limestone Archways */}
          <path
            d="M140,355 V165 A85,85 0 0,1 310,165 V355 Z"
            fill={`url(#glow-${project.id}-${mode})`}
            stroke={frameStroke}
            strokeWidth="4"
          />
          <path
            d="M490,355 V165 A85,85 0 0,1 660,165 V355 Z"
            fill={`url(#glow-${project.id}-${mode})`}
            stroke={frameStroke}
            strokeWidth="4"
          />
          {/* Monolithic Island & Brass Lantern Cluster */}
          <rect x="275" y="302" width="250" height="58" rx="4" fill={isBefore ? '#66666A' : '#E7DEC8'} stroke={frameStroke} strokeWidth="2" />
          {!isBefore && (
            <g>
              <line x1="360" y1="95" x2="360" y2="185" stroke={accent} strokeWidth="2" />
              <circle cx="360" cy="198" r="14" fill="#FFD17C" stroke={accent} strokeWidth="2.5" />
              <line x1="405" y1="95" x2="405" y2="165" stroke={accent} strokeWidth="2" />
              <circle cx="405" cy="176" r="11" fill="#FFD17C" stroke={accent} strokeWidth="2" />
              <line x1="445" y1="95" x2="445" y2="195" stroke={accent} strokeWidth="2" />
              <circle cx="445" cy="208" r="12" fill="#FFD17C" stroke={accent} strokeWidth="2" />
            </g>
          )}
        </g>
      )}

      {project.sceneStyle === 'courtyard_pavilion' && (
        <g>
          {/* Central Water Court */}
          <rect x="65" y="78" width="670" height="312" fill={wallFill} />
          <rect x="245" y="96" width="310" height="250" fill={`url(#glow-${project.id}-${mode})`} />
          {/* Sandstone Colonnade Piers */}
          {[110, 210, 560, 660].map((x) => (
            <rect key={x} x={x} y="96" width="28" height="292" fill={isBefore ? '#66666A' : '#855834'} />
          ))}
          {/* Jaali Lattice Screen */}
          {!isBefore && (
            <g opacity="0.72" stroke={accent} strokeWidth="1.5">
              {Array.from({ length: 7 }).map((_, i) => (
                <line key={`v-${i}`} x1={270 + i * 42} y1="108" x2={270 + i * 42} y2="265" />
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <line key={`h-${i}`} x1="255" y1={135 + i * 38} x2="545" y2={135 + i * 38} />
              ))}
            </g>
          )}
          {/* Courtyard Lotus Water Basin */}
          <polygon points="225,388 575,388 625,458 175,458" fill={isBefore ? '#3E3E42' : '#1B3A3E'} stroke={accent} strokeWidth="2" />
        </g>
      )}

      {(project.sceneStyle === 'executive_atrium' ||
        project.sceneStyle === 'double_height_salon' ||
        project.sceneStyle === 'atelier_lounge') && (
        <g>
          {/* Architectural Interior Perspective Shell */}
          <polygon points="80,68 720,68 625,148 175,148" fill={isBefore ? '#525256' : '#261E17'} />
          <polygon points="80,68 175,148 175,365 80,415" fill={isBefore ? '#68686C' : '#6A472B'} />
          <polygon points="720,68 625,148 625,365 720,415" fill={isBefore ? '#68686C' : '#6A472B'} />
          <rect x="175" y="148" width="450" height="217" fill={`url(#glow-${project.id}-${mode})`} />
          <rect x="175" y="148" width="450" height="217" fill={`url(#glass-${project.id}-${mode})`} />

          {/* Architectural Fluting / Vitrines */}
          {[220, 295, 370, 445, 520, 580].map((x) => (
            <line
              key={x}
              x1={x}
              y1="152"
              x2={x}
              y2="362"
              stroke={isBefore ? '#4B4B4F' : accent}
              strokeWidth={project.sceneStyle === 'executive_atrium' ? '3' : '2'}
              opacity="0.7"
            />
          ))}

          {/* Sculptural Monolith / Reception / Staircase */}
          {project.sceneStyle === 'double_height_salon' ? (
            <g>
              {[0, 1, 2, 3, 4, 5].map((step) => (
                <rect
                  key={step}
                  x={235 + step * 38}
                  y={332 - step * 24}
                  width="82"
                  height="12"
                  fill={isBefore ? '#6B6B70' : '#E7DEC8'}
                  stroke={frameStroke}
                  strokeWidth="1.5"
                />
              ))}
              {!isBefore && (
                <circle cx="465" cy="195" r="34" fill="none" stroke="#FFD68A" strokeWidth="3" />
              )}
            </g>
          ) : (
            <g>
              <rect
                x="265"
                y="296"
                width="270"
                height="58"
                rx="4"
                fill={isBefore ? '#5C5C60' : secondary}
                stroke={frameStroke}
                strokeWidth="2.5"
              />
              {!isBefore && (
                <rect x="280" y="344" width="240" height="4" fill="#FFD17C" opacity="0.9" />
              )}
            </g>
          )}
        </g>
      )}

      {/* Architectural Grid Lines in Before Mode */}
      {isBefore && (
        <g stroke="#9CA3AF" strokeWidth="1" strokeDasharray="6 6" opacity="0.45">
          <line x1="80" y1="70" x2="720" y2="70" />
          <line x1="80" y1="390" x2="720" y2="390" />
          <line x1="400" y1="40" x2="400" y2="480" />
          <text x="95" y="45" fill="#D1D5DB" fontSize="13" fontFamily="monospace" stroke="none">
            RAW STRUCTURAL SHELL · PRE-INTERVENTION
          </text>
        </g>
      )}
    </svg>
  );
}
