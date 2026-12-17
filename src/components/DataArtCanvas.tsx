import React from 'react';
import type { DataArtVariant } from '../data/portfolio';

interface DataArtCanvasProps {
  variant: DataArtVariant;
  theme?: 'dark' | 'light';
  className?: string;
  imageUrl?: string;
  title?: string;
}

/**
 * Bespoke inline SVG data visualizations strictly themed in the Olive / Sage / Beige palette.
 * Eliminates fragile external image dependencies while allowing optional imageUrl overrides.
 */
export const DataArtCanvas: React.FC<DataArtCanvasProps> = ({
  variant,
  theme = 'dark',
  className = '',
  imageUrl,
  title = 'Data visualization',
}) => {
  if (imageUrl) {
    return (
      <div
        className={`relative overflow-hidden ${
          theme === 'dark' ? 'bg-[#1C261B]' : 'bg-[#FAF8F4]'
        } ${className}`}
      >
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const isDark = theme === 'dark';
  const bg = isDark ? '#1C261B' : '#FAF8F4';
  const surface = isDark ? '#273525' : '#E6E1D6';
  const gridStroke = isDark ? 'rgba(200, 214, 174, 0.12)' : 'rgba(28, 38, 27, 0.10)';
  const primaryStroke = isDark ? '#C8D6AE' : '#3B4F33';
  const secondaryStroke = isDark ? 'rgba(242, 239, 233, 0.45)' : 'rgba(79, 93, 74, 0.55)';
  const mutedFill = isDark ? 'rgba(200, 214, 174, 0.16)' : 'rgba(59, 79, 51, 0.12)';
  const nodeFill = isDark ? '#F2EFE9' : '#1C261B';
  const accentFill = isDark ? '#C8D6AE' : '#3B4F33';

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: bg }}
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full block"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={title}
      >
        <defs>
          <pattern
            id={`grid-${variant}-${theme}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke={gridStroke}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="400" height="220" fill={bg} />
        <rect width="400" height="220" fill={`url(#grid-${variant}-${theme})`} />

        {variant === 'polar-seasonal' && (
          <g transform="translate(200, 112)">
            {[28, 52, 76, 98].map((r, idx) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r}
                fill="none"
                stroke={idx === 2 ? primaryStroke : gridStroke}
                strokeWidth={idx === 2 ? 1.2 : 1}
                strokeDasharray={idx % 2 === 1 ? '3 4' : undefined}
              />
            ))}
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1={Math.cos((deg * Math.PI) / 180) * -102}
                y1={Math.sin((deg * Math.PI) / 180) * -102}
                x2={Math.cos((deg * Math.PI) / 180) * 102}
                y2={Math.sin((deg * Math.PI) / 180) * 102}
                stroke={gridStroke}
                strokeWidth="0.9"
              />
            ))}
            {/* P10-P90 quantile ribbon */}
            <polygon
              points="0,-84 44,-66 78,-34 86,18 58,64 8,74 -46,68 -74,24 -76,-30 -44,-70"
              fill={mutedFill}
              stroke={secondaryStroke}
              strokeWidth="1.2"
            />
            {/* Median forecast radial envelope */}
            <polygon
              points="0,-68 34,-50 62,-24 68,14 44,50 6,58 -36,52 -58,18 -60,-22 -34,-54"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="2.2"
            />
            {[
              [0, -68],
              [62, -24],
              [68, 14],
              [44, 50],
              [-36, 52],
              [-60, -22],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="4.5" fill={bg} stroke={primaryStroke} strokeWidth="2" />
                <circle cx={cx} cy={cy} r="1.6" fill={nodeFill} />
              </g>
            ))}
            <circle cx="0" cy="0" r="4" fill={accentFill} />
            <text
              x="108"
              y="-66"
              fill={secondaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              P90 BAND
            </text>
            <text
              x="108"
              y="-52"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              4.2% MAPE
            </text>
          </g>
        )}

        {variant === 'topo-network' && (
          <g>
            {/* Topographic elevation contour lines */}
            <path
              d="M -20 175 C 60 120, 120 190, 210 132 C 290 80, 340 140, 420 90"
              fill="none"
              stroke={gridStroke}
              strokeWidth="1.2"
            />
            <path
              d="M -20 140 C 70 85, 130 155, 220 98 C 300 45, 350 110, 420 60"
              fill="none"
              stroke={gridStroke}
              strokeWidth="1.2"
            />
            <path
              d="M 20 220 C 90 155, 165 180, 245 120 C 315 70, 360 110, 415 130"
              fill="none"
              stroke={secondaryStroke}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <ellipse
              cx="195"
              cy="112"
              rx="125"
              ry="68"
              fill="none"
              stroke={gridStroke}
              strokeWidth="1.1"
              transform="rotate(-12 195 112)"
            />
            <ellipse
              cx="195"
              cy="112"
              rx="82"
              ry="42"
              fill={mutedFill}
              stroke={secondaryStroke}
              strokeWidth="1"
              transform="rotate(-12 195 112)"
            />
            {/* Secondary network edges */}
            <path
              d="M 65 154 L 130 82 L 200 112 L 278 62 L 342 128 M 130 82 L 156 164 L 265 158 L 342 128"
              fill="none"
              stroke={secondaryStroke}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Optimal CVRPTW spine route */}
            <path
              d="M 65 154 Q 108 110 130 82 T 200 112 T 278 62 T 342 128"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Depot & stop nodes */}
            {[
              { x: 65, y: 154, depot: true },
              { x: 130, y: 82, depot: false },
              { x: 200, y: 112, depot: true },
              { x: 278, y: 62, depot: false },
              { x: 342, y: 128, depot: false },
              { x: 156, y: 164, depot: false },
              { x: 265, y: 158, depot: false },
            ].map((node, idx) => (
              <g key={idx}>
                {node.depot && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="11"
                    fill="none"
                    stroke={primaryStroke}
                    strokeWidth="1.2"
                    opacity="0.7"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.depot ? 5.5 : 4}
                  fill={node.depot ? nodeFill : bg}
                  stroke={primaryStroke}
                  strokeWidth="2"
                />
              </g>
            ))}
            <text
              x="24"
              y="32"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              SOLVER // CVRPTW OPTIMAL PATH
            </text>
          </g>
        )}

        {variant === 'shap-attribution' && (
          <g>
            {/* Calibration curve panel (right) & SHAP bars (left) */}
            <line x1="215" y1="24" x2="215" y2="196" stroke={gridStroke} strokeWidth="1" />
            <text
              x="24"
              y="34"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              SHAP DRIVERS
            </text>
            {[
              { y: 58, w: 126, pos: true, label: 'SEAT DECAY' },
              { y: 86, w: 94, pos: true, label: 'TICKET LAG' },
              { y: 114, w: 72, pos: false, label: 'API ADOPTION' },
              { y: 142, w: 58, pos: true, label: 'IDLE STREAK' },
              { y: 170, w: 84, pos: false, label: 'TENURE MO' },
            ].map((bar) => (
              <g key={bar.label}>
                <text
                  x="24"
                  y={bar.y + 4}
                  fill={secondaryStroke}
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {bar.label}
                </text>
                <rect
                  x="104"
                  y={bar.y - 6}
                  width={bar.w * 0.72}
                  height="11"
                  rx="2"
                  fill={bar.pos ? accentFill : surface}
                  stroke={bar.pos ? 'none' : primaryStroke}
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* ROC / Calibration chart */}
            <text
              x="236"
              y="34"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              ROC AUC 0.91
            </text>
            <rect
              x="236"
              y="48"
              width="136"
              height="136"
              fill={surface}
              fillOpacity="0.45"
              stroke={gridStroke}
              strokeWidth="1"
            />
            <line
              x1="236"
              y1="184"
              x2="372"
              y2="48"
              stroke={secondaryStroke}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M 236 184 Q 246 78 292 60 T 372 48 L 372 184 Z"
              fill={mutedFill}
            />
            <path
              d="M 236 184 Q 246 78 292 60 T 372 48"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="2.4"
            />
            <circle cx="272" cy="75" r="4.5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          </g>
        )}

        {variant === 'anomaly-waveform' && (
          <g>
            <text
              x="24"
              y="32"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              PSI DRIFT // CONFORMAL BANDS
            </text>
            {/* Conformal confidence envelope */}
            <path
              d="M 20 96 C 65 82, 100 105, 145 92 C 190 80, 230 102, 275 88 C 320 75, 355 96, 385 84 L 385 144 C 355 152, 320 135, 275 148 C 230 162, 190 140, 145 152 C 100 165, 65 142, 20 154 Z"
              fill={mutedFill}
            />
            {/* Threshold control lines */}
            <line
              x1="20"
              y1="68"
              x2="385"
              y2="68"
              stroke={secondaryStroke}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="20"
              y1="172"
              x2="385"
              y2="172"
              stroke={secondaryStroke}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {/* Signal waveform with detected drift spikes */}
            <path
              d="M 20 124 L 46 118 L 68 130 L 92 115 L 116 122 L 136 52 L 154 134 L 176 118 L 202 126 L 228 112 L 252 128 L 274 44 L 292 138 L 316 116 L 342 124 L 366 114 L 385 120"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Highlighted anomaly peaks */}
            {[
              { x: 136, y: 52 },
              { x: 274, y: 44 },
            ].map((pt, i) => (
              <g key={i}>
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2="188"
                  stroke={primaryStroke}
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                <circle cx={pt.x} cy={pt.y} r="9" fill="none" stroke={primaryStroke} strokeWidth="1.2" />
                <circle cx={pt.x} cy={pt.y} r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
              </g>
            ))}
            <text
              x="286"
              y="46"
              fill={nodeFill}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              z=+4.1σ
            </text>
          </g>
        )}

        {variant === 'vision-patch' && (
          <g>
            <text
              x="24"
              y="32"
              fill={primaryStroke}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              GRAD-CAM // INT8 FEATURE MAP
            </text>
            {/* 6x4 convolutional attention matrix */}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 6 }).map((__, col) => {
                const isHot =
                  (row === 1 && (col === 2 || col === 3)) ||
                  (row === 2 && (col === 2 || col === 3 || col === 4));
                const isMid =
                  (row === 1 && col === 4) ||
                  (row === 2 && col === 1) ||
                  (row === 0 && col === 3);
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={30 + col * 32}
                    y={48 + row * 34}
                    width="28"
                    height="30"
                    rx="3"
                    fill={
                      isHot
                        ? accentFill
                        : isMid
                        ? mutedFill
                        : surface
                    }
                    fillOpacity={isHot ? 0.92 : isMid ? 0.85 : 0.4}
                    stroke={isHot ? nodeFill : gridStroke}
                    strokeWidth={isHot ? 1.4 : 0.8}
                  />
                );
              })
            )}
            {/* Bounding reticle over hot region */}
            <rect
              x="91"
              y="79"
              width="98"
              height="70"
              rx="4"
              fill="none"
              stroke={nodeFill}
              strokeWidth="1.6"
              strokeDasharray="5 3"
            />
            {/* Right side distillation accuracy curve */}
            <text
              x="248"
              y="56"
              fill={secondaryStroke}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              TOP-1: 94.6%
            </text>
            <text
              x="248"
              y="70"
              fill={secondaryStroke}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              SIZE: 4.1 MB
            </text>
            <path
              d="M 248 178 C 266 125, 294 98, 324 90 C 345 84, 362 82, 376 81"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="2.4"
            />
            <path
              d="M 248 178 C 272 142, 302 115, 336 105 C 352 100, 365 98, 376 97"
              fill="none"
              stroke={secondaryStroke}
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <circle cx="376" cy="81" r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          </g>
        )}

        {variant === 'polar-cluster' && (
          <g transform="translate(200, 112)">
            {[36, 68, 96].map((r) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r}
                fill="none"
                stroke={gridStroke}
                strokeWidth="1"
              />
            ))}
            <line x1="-112" y1="0" x2="112" y2="0" stroke={gridStroke} strokeWidth="1" />
            <line x1="0" y1="-102" x2="0" y2="102" stroke={gridStroke} strokeWidth="1" />

            {/* Cluster hulls */}
            <circle cx="-58" cy="-32" r="32" fill={mutedFill} stroke={primaryStroke} strokeWidth="1.2" />
            <circle cx="64" cy="-22" r="28" fill={mutedFill} stroke={secondaryStroke} strokeWidth="1.1" strokeDasharray="3 3" />
            <circle cx="12" cy="48" r="34" fill={mutedFill} stroke={primaryStroke} strokeWidth="1.2" />

            {/* Scatter embedding points */}
            {[
              [-72, -38],
              [-54, -46],
              [-48, -22],
              [-66, -18],
              [-40, -34],
              [54, -30],
              [70, -14],
              [78, -32],
              [56, -8],
              [4, 42],
              [18, 56],
              [28, 38],
              [-6, 58],
              [12, 32],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx % 3 === 0 ? 3.5 : 2.5}
                fill={idx % 3 === 0 ? nodeFill : primaryStroke}
              />
            ))}

            {/* Cluster centroids */}
            {[
              { x: -58, y: -32, label: 'HAWKISH' },
              { x: 64, y: -22, label: 'GROWTH' },
              { x: 12, y: 48, label: 'RATES' },
            ].map((c) => (
              <g key={c.label}>
                <circle cx={c.x} cy={c.y} r="5.5" fill={bg} stroke={primaryStroke} strokeWidth="2" />
                <text
                  x={c.x + 9}
                  y={c.y + 3}
                  fill={primaryStroke}
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {c.label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
