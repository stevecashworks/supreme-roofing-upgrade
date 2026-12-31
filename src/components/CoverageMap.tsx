import { OFFICES } from '../data/siteData';

interface MapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  branchId: string;
  isBranch: boolean;
}

// Stylized schematic coordinates inside viewBox="0 0 680 390" representing Supreme Roofing's real U.S. corridors
const MAP_NODES: MapNode[] = [
  // Primary branch offices
  { id: 'dallas', label: 'Dallas HQ', x: 354, y: 274, branchId: 'dallas', isBranch: true },
  { id: 'oklahoma', label: 'Oklahoma City', x: 344, y: 214, branchId: 'oklahoma', isBranch: true },
  { id: 'denver', label: 'Denver Metro', x: 242, y: 168, branchId: 'denver', isBranch: true },
  { id: 'new-england', label: 'New England', x: 590, y: 108, branchId: 'new-england', isBranch: true },
  // Connected major commercial metro corridors
  { id: 'la', label: 'Los Angeles', x: 104, y: 236, branchId: 'denver', isBranch: false },
  { id: 'tulsa', label: 'Tulsa', x: 378, y: 204, branchId: 'oklahoma', isBranch: false },
  { id: 'kc', label: 'Kansas City', x: 392, y: 168, branchId: 'dallas', isBranch: false },
  { id: 'louisville', label: 'Louisville', x: 472, y: 194, branchId: 'dallas', isBranch: false },
  { id: 'philly', label: 'Philadelphia', x: 556, y: 152, branchId: 'new-england', isBranch: false },
  { id: 'nyc', label: 'New York', x: 576, y: 132, branchId: 'new-england', isBranch: false },
  { id: 'boston', label: 'Boston', x: 616, y: 98, branchId: 'new-england', isBranch: false },
];

interface CoverageMapProps {
  selectedBranchId: string;
  onSelectBranch: (branchId: string) => void;
}

export function CoverageMap({ selectedBranchId, onSelectBranch }: CoverageMapProps) {
  const activeOffice = OFFICES.find((o) => o.id === selectedBranchId) ?? OFFICES[0];
  const branchCoords = new Map<string, { x: number; y: number }>();
  MAP_NODES.filter((n) => n.isBranch).forEach((n) =>
    branchCoords.set(n.id, { x: n.x, y: n.y }),
  );

  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--band-bg)] p-5 sm:p-6 text-white">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
        <p className="text-xs font-semibold text-slate-200">
          National Dispatch Corridor Map
        </p>
        <p className="font-mono text-xs text-slate-400">
          Click any branch or metro node
        </p>
      </div>

      <div className="relative mt-4">
        <svg
          viewBox="0 0 680 390"
          className="w-full h-auto"
          role="img"
          aria-label="Interactive map of Supreme Roofing regional branches and major metro service corridors"
        >
          {/* Minimalist architectural continental US silhouette */}
          <path
            d="M78,76 L132,68 L174,64 L228,74 L302,76 L372,72 L428,82 L478,94 L526,100 L562,88 L592,70 L618,64 L636,88 L628,116 L608,128 L590,152 L572,174 L558,198 L544,230 L536,266 L546,304 L528,332 L512,326 L500,294 L468,284 L424,292 L396,300 L372,332 L344,344 L318,314 L292,292 L254,284 L208,278 L160,264 L112,248 L88,214 L68,162 L66,112 Z"
            fill="#152A4C"
            stroke="#334E7B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Subtle latitude / longitude architectural reference lines */}
          <g stroke="#223B63" strokeWidth="0.75" opacity="0.7">
            <line x1="70" y1="145" x2="620" y2="145" />
            <line x1="78" y1="225" x2="545" y2="225" />
            <line x1="210" y1="74" x2="210" y2="280" />
            <line x1="354" y1="74" x2="354" y2="338" />
            <line x1="490" y1="96" x2="490" y2="290" />
          </g>

          {/* Corridor arcs connecting metros to their managing branch */}
          {MAP_NODES.filter((n) => !n.isBranch).map((metro) => {
            const origin = branchCoords.get(metro.branchId);
            if (!origin) return null;
            const isHighlighted = metro.branchId === selectedBranchId;
            const midX = (origin.x + metro.x) / 2;
            const midY = (origin.y + metro.y) / 2 - 22;

            return (
              <path
                key={`arc-${metro.id}`}
                d={`M ${origin.x} ${origin.y} Q ${midX} ${midY} ${metro.x} ${metro.y}`}
                fill="none"
                stroke={isHighlighted ? '#DA291C' : '#4E6B9A'}
                strokeWidth={isHighlighted ? '2.2' : '1.1'}
                strokeDasharray={isHighlighted ? undefined : '3 4'}
                opacity={isHighlighted ? 0.95 : 0.45}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Metro Nodes */}
          {MAP_NODES.filter((n) => !n.isBranch).map((node) => {
            const isHighlighted = node.branchId === selectedBranchId;
            return (
              <g
                key={node.id}
                onClick={() => onSelectBranch(node.branchId)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} corridor`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBranch(node.branchId);
                  }
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHighlighted ? 5.5 : 4}
                  fill={isHighlighted ? '#FFFFFF' : '#94A3B8'}
                  stroke="#0C1B33"
                  strokeWidth="1.5"
                />
                <text
                  x={node.x + (node.x > 540 ? -10 : 0)}
                  y={node.y + (node.id === 'nyc' ? 14 : node.id === 'philly' ? 16 : -10)}
                  textAnchor={node.x > 540 ? 'end' : 'middle'}
                  fontSize="10.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fill={isHighlighted ? '#FFFFFF' : '#94A3B8'}
                  fontWeight={isHighlighted ? '600' : '400'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Primary Branch Office Nodes */}
          {MAP_NODES.filter((n) => n.isBranch).map((node) => {
            const isActive = node.branchId === selectedBranchId;
            return (
              <g
                key={node.id}
                onClick={() => onSelectBranch(node.branchId)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} office`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBranch(node.branchId);
                  }
                }}
              >
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="16"
                    fill="#DA291C"
                    opacity="0.24"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 8.5 : 6.5}
                  fill={isActive ? '#DA291C' : '#FFFFFF'}
                  stroke={isActive ? '#FFFFFF' : '#0C1B33'}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.id === 'dallas' ? node.y + 22 : node.id === 'new-england' ? node.y - 14 : node.y - 15}
                  textAnchor="middle"
                  fontSize="12"
                  fontFamily="Archivo, sans-serif"
                  fontWeight="700"
                  fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <span>
          Active branch: <strong className="text-white">{activeOffice.name}</strong>
        </span>
        <span className="font-mono text-slate-400 tabular-nums">{activeOffice.phone}</span>
      </div>
    </div>
  );
}
